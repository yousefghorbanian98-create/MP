"""Runtime query probe — DAT-03 (N+1 detection) and DAT-04 (query budget).

sqltap و nplusone هیچ‌کدام در این محیط نصب نیستند و Docker هم برای مصرف‌کننده‌ای
مثل SonarQube وجود ندارد. این ابزار همان پرسش را بدون dependency خارجی می‌سنجد:
API واقعی را روی یک SQLite دورریز بالا می‌آورد، با نشست واقعی عضو چند مسیر خواندن
را صدا می‌زند و شمار SQL هر درخواست را با listener رسمی SQLAlchemy می‌شمارد.

**دادهٔ واقعی، نه دیتابیس خالی.** پیش از بالا آمدن API یک مجموعهٔ دادهٔ
غیرساده ساخته می‌شود (۴۰ عضو، ۱۷ حرکت، برنامهٔ ۴ هفته‌ای با ۴۸ ردیف حرکت،
۸۰ بازخورد ست، ۴ اندازه‌گیری JP7، ۴۰ چک‌این و …). روی دیتابیس خالی هیچ N+1
دیده نمی‌شود و «بودجهٔ کوئری» بی‌معنا پاس می‌شود؛ پس اگر داده کم باشد یا
پاسخ‌ها حالت «ناقص» برگردانند، `data_sufficient=false` می‌شود و گیت
DAT-03/DAT-04 باید **fail** شود، نه pass.

- N+1: یک shape یکسان از SELECT که در یک درخواست چند بار تکرار شود.
- بودجهٔ کوئری: سقف تعداد SELECT برای هر درخواست خواندن.
- کفایت داده: آستانهٔ تعداد ردیف‌ها + پاسخِ غیرخالی/غیرناقص مسیرهای داده‌محور.

Run:
    MP_ENVIRONMENT=development PYTHONPATH=. python3 tools/audit/query_probe.py \
        --output evidence/audit-<DATE>/artifacts/query-profile.json
"""

import argparse
import contextlib
import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.request
from datetime import UTC, date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BACKEND = ROOT / "mp-app" / "backend"
N_PLUS_ONE_REPEATS = 4
QUERY_BUDGET = 12
TARGET_PHONE = "09120000000"
OTHER_MEMBERS = 39
TARGET_WEEKS = 4
TARGET_DAYS = 4
TARGET_EXERCISES_PER_DAY = 3
TARGET_FEEDBACKS = 80
TARGET_CHECKINS = 40

# آستانهٔ کفایت داده — زیر این عددها نتیجهٔ probe معنا ندارد.
MIN_DATA = {
    "exercises": 17,
    "gym_classes": 6,
    "members": 40,
    "checkins_total": 150,
    "target_checkins": 30,
    "program_exercises_total": 150,
    "target_program_exercises": 40,
    "set_feedbacks_total": 150,
    "target_set_feedbacks": 60,
    "target_jp7_measurements": 3,
    "target_assessments": 2,
}

# گروه عضلانی هر حرکت کتابخانه (کلید LIBRARY در engine/workout.py)
_MUSCLE_BY_KEY = {
    "back_squat": "legs",
    "bench_press": "chest",
    "deadlift": "back",
    "overhead_press": "shoulders",
    "barbell_row": "back",
    "pull_up": "back",
    "leg_press": "legs",
    "dumbbell_curl": "arms",
    "triceps_pushdown": "arms",
    "plank": "core",
    "lunge": "legs",
    "lat_pulldown": "back",
    "leg_curl": "legs",
    "face_pull": "shoulders",
    "hip_thrust": "legs",
    "calf_raise": "legs",
    "machine_chest_press": "chest",
}

_JP7_SITES = ("chest", "abdomen", "thigh", "triceps", "suprailiac", "midaxillary", "subscapular")


def _normalize(sql: str) -> str:
    """همان SELECT با پارامترهای متفاوت یک shape است."""
    return re.sub(r"\s+", " ", sql).strip().lower()


def _call(method: str, url: str, token: str | None = None, body: dict | None = None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    if data is not None:
        req.add_header("Content-Type", "application/json")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return resp.status, resp.read()
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read()


def _wait(base: str, timeout: float = 90.0) -> bool:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            if _call("GET", f"{base}/health")[0] < 500:
                return True
        except OSError:
            pass
        time.sleep(0.5)
    return False


def _seed() -> dict:
    """دادهٔ واقعی‌نما و قطعی می‌سازد و شمار ردیف‌ها را برمی‌گرداند.

    همهٔ ردیف‌ها با ORM و مدل‌های خود پروژه ساخته می‌شوند. حرکت‌ها با
    شناسهٔ LIBRARY ساخته می‌شوند تا برنامه، بازخورد ست و گزارش حجم به هم
    وصل باشند — در غیر این صورت گزارش‌ها حالت «ناقص» می‌دهند.
    """
    from db.base import get_session_factory, init_db
    from db.models import (
        Assessment14Domain,
        CheckIn,
        ClassBooking,
        DomainScore,
        Exercise,
        GymClass,
        JacksonPollockMeasurement,
        Member,
        Membership,
        ProgramExercise,
        ProgramWeek,
        SetFeedback,
        User,
        WorkoutProgram,
    )
    from engine.workout import LIBRARY

    init_db()
    session_factory = get_session_factory()
    db = session_factory()
    now = datetime.now(UTC).replace(microsecond=0)
    try:
        # ۱) کتابخانهٔ حرکات (شناسه‌های LIBRARY)
        for key, item in LIBRARY.items():
            db.add(
                Exercise(
                    id=item["exercise_id"],
                    external_id=key,
                    name_fa=item["name"],
                    name_en=key,
                    muscle_group=_MUSCLE_BY_KEY.get(key, "full_body"),
                    equipment=item.get("equipment", ""),
                )
            )
        exercise_ids = sorted(item["exercise_id"] for item in LIBRARY.values())
        library_keys = list(LIBRARY.keys())

        # ۲) کلاس‌های گروهی
        classes = []
        for i in range(8):
            gym_class = GymClass(
                name=f"کلاس گروهی {i + 1}", capacity=12, schedule_text=f"روز {i + 1} — ۱۸:۰۰"
            )
            db.add(gym_class)
            classes.append(gym_class)
        db.flush()

        def add_member(phone: str, name: str, gender: str, index: int) -> tuple[User, Member]:
            user = User(phone=phone, full_name=name, role="member")
            db.add(user)
            db.flush()
            member = Member(
                user_id=user.id,
                gender=gender,
                height_cm=165 + index % 20,
                goal=["strength", "hypertrophy", "weight_loss"][index % 3],
                birth_date=date(1985 + index % 15, 1 + index % 12, 1 + index % 27),
            )
            db.add(member)
            db.flush()
            return user, member

        # ۳) عضو هدف (همان شماره‌ای که probe با آن وارد می‌شود)
        _, target = add_member(TARGET_PHONE, "عضو سنجش کارایی", "male", 0)

        # ۴) سایر اعضا — برای اینکه پاسخ‌ها و کوئری‌ها روی دادهٔ غیرساده اجرا شوند
        others = []
        for i in range(1, OTHER_MEMBERS + 1):
            _, member = add_member(
                f"0912{1000000 + i}", f"عضو {i + 1}", "female" if i % 2 else "male", i
            )
            others.append(member)

        def add_program(member: Member, weeks: int, days: int, per_day: int, tag: int) -> int:
            program = WorkoutProgram(
                member_id=member.id,
                status="approved",
                goal=["strength", "hypertrophy", "weight_loss"][tag % 3],
                engine_version="rules-1.0.0",
                approved_at=now - timedelta(days=10),
            )
            db.add(program)
            db.flush()
            order = 0
            for week_no in range(1, weeks + 1):
                week = ProgramWeek(program_id=program.id, week_number=week_no, focus=f"هفتهٔ {week_no}")
                db.add(week)
                db.flush()
                for day in range(1, days + 1):
                    for slot in range(per_day):
                        order += 1
                        ex_id = exercise_ids[(tag + week_no + day + slot) % len(exercise_ids)]
                        db.add(
                            ProgramExercise(
                                week_id=week.id,
                                exercise_id=ex_id,
                                day=day,
                                order=order,
                                sets=3 + (slot % 2),
                                reps="8-12",
                                load_pct=70,
                                rest_seconds=90,
                            )
                        )
            return program.id

        # یک برنامهٔ قبلی هم دارد — عضو واقعی بدون تاریخچه نیست و مسیر فهرست برنامه‌ها
        # باید بیش از یک ردیف برگرداند. برنامهٔ فعلی آخر ساخته می‌شود تا
        # «آخرین برنامه» (readiness/volume) همان برنامه‌ای باشد که بازخورد دارد.
        add_program(target, 2, 1, 3, 5)
        target_program_id = add_program(target, TARGET_WEEKS, TARGET_DAYS, TARGET_EXERCISES_PER_DAY, 0)
        for i, member in enumerate(others):
            add_program(member, 2, 1, 3, i + 1)

        # ۵) اشتراک‌ها و چک‌این‌ها
        def add_memberships(member: Member, count: int, tag: int) -> None:
            for n in range(count):
                started = now - timedelta(days=200 - tag * 3 - n * 90)
                db.add(
                    Membership(
                        member_id=member.id,
                        plan_name=["ماهانه", "سه‌ماهه", "سالانه"][n % 3],
                        started_at=started,
                        expires_at=started + timedelta(days=90),
                        status="active" if n == 0 else "expired",
                        price_rial=2_500_000 * (n + 1),
                    )
                )

        add_memberships(target, 3, 0)
        for i, member in enumerate(others):
            add_memberships(member, 1, i + 1)

        for i in range(TARGET_CHECKINS):
            entered = now - timedelta(days=i // 2, hours=2 + i % 6)
            db.add(
                CheckIn(
                    member_id=target.id,
                    method=["qr", "face", "manual"][i % 3],
                    result="ok",
                    created_at=entered,
                    checked_out_at=entered + timedelta(hours=1),
                )
            )
        for member in others:
            for i in range(5):
                db.add(
                    CheckIn(
                        member_id=member.id,
                        method="qr",
                        result="ok",
                        created_at=now - timedelta(days=i * 3),
                        checked_out_at=now - timedelta(days=i * 3) + timedelta(hours=1),
                    )
                )

        # ۶) بازخورد ست — ۴۰ ردیف در ۷ روز اخیر و ۴۰ ردیف در ۷ روز قبل
        for i in range(TARGET_FEEDBACKS):
            days_ago = (i % 7) if i < TARGET_FEEDBACKS // 2 else 7 + (i % 7)
            db.add(
                SetFeedback(
                    member_id=target.id,
                    program_id=target_program_id,
                    movement_id=library_keys[i % len(library_keys)],
                    weight=40 + (i % 12) * 5,
                    target_reps=10,
                    reps_done=8 + (i % 4),
                    rir=1 + i % 3,
                    soreness=2 + i % 4,
                    created_at=now - timedelta(days=days_ago, hours=i % 5),
                )
            )
        for i, member in enumerate(others):
            for n in range(3):
                db.add(
                    SetFeedback(
                        member_id=member.id,
                        movement_id=library_keys[(i + n) % len(library_keys)],
                        weight=30 + n * 5,
                        target_reps=10,
                        reps_done=9,
                        rir=2,
                        created_at=now - timedelta(days=n + 1),
                    )
                )

        # ۷) روند JP7 — چهار اندازه‌گیری در ۹۰ روز
        for i in range(4):
            values = {site: 12 + i + idx for idx, site in enumerate(_JP7_SITES)}
            db.add(
                JacksonPollockMeasurement(
                    member_id=target.id,
                    measured_at=now - timedelta(days=90 - i * 30),
                    age=34,
                    gender="male",
                    skinfolds_mm=json.dumps(values),
                    body_fat_pct=None,
                    quality="caliper",
                    method="jp7",
                )
            )

        # ۸) ارزیابی ۱۴ دامنه — سه جلسه
        for session_no in range(3):
            assessment = Assessment14Domain(
                member_id=target.id, total_score=45 + session_no, notes=f"جلسهٔ {session_no + 1}"
            )
            db.add(assessment)
            db.flush()
            for domain in range(1, 15):
                db.add(
                    DomainScore(
                        assessment_id=assessment.id,
                        domain=domain,
                        score=2 + (domain + session_no) % 4,
                    )
                )

        # ۹) رزرو کلاس
        for i, member in enumerate(others[:20]):
            db.add(
                ClassBooking(
                    class_id=classes[i % len(classes)].id,
                    member_id=member.id,
                    status="confirmed",
                )
            )

        db.commit()
        return _counts(db, target.id)
    finally:
        db.close()


def _counts(db, target_id: int) -> dict:
    from db.models import (
        Assessment14Domain,
        CheckIn,
        Exercise,
        GymClass,
        JacksonPollockMeasurement,
        Member,
        ProgramExercise,
        ProgramWeek,
        SetFeedback,
        WorkoutProgram,
    )
    from sqlalchemy import func, select

    def count(stmt) -> int:
        return int(db.scalar(stmt) or 0)

    return {
        "exercises": count(select(func.count()).select_from(Exercise)),
        "gym_classes": count(select(func.count()).select_from(GymClass)),
        "members": count(select(func.count()).select_from(Member)),
        "checkins_total": count(select(func.count()).select_from(CheckIn)),
        "target_checkins": count(
            select(func.count()).select_from(CheckIn).where(CheckIn.member_id == target_id)
        ),
        "program_exercises_total": count(select(func.count()).select_from(ProgramExercise)),
        "target_program_exercises": count(
            select(func.count())
            .select_from(ProgramExercise)
            .join(ProgramWeek, ProgramExercise.week_id == ProgramWeek.id)
            .join(WorkoutProgram, ProgramWeek.program_id == WorkoutProgram.id)
            .where(WorkoutProgram.member_id == target_id)
        ),
        "set_feedbacks_total": count(select(func.count()).select_from(SetFeedback)),
        "target_set_feedbacks": count(
            select(func.count()).select_from(SetFeedback).where(SetFeedback.member_id == target_id)
        ),
        "target_jp7_measurements": count(
            select(func.count())
            .select_from(JacksonPollockMeasurement)
            .where(JacksonPollockMeasurement.member_id == target_id)
        ),
        "target_assessments": count(
            select(func.count())
            .select_from(Assessment14Domain)
            .where(Assessment14Domain.member_id == target_id)
        ),
    }


def _list_len(payload) -> int | None:
    if isinstance(payload, list):
        return len(payload)
    if isinstance(payload, dict):
        for key in ("items", "results", "plans", "classes"):
            value = payload.get(key)
            if isinstance(value, list):
                return len(value)
    return None


def _payload_checks(responses: dict[str, object]) -> list[dict]:
    """پاسخ‌ها باید غیرخالی و غیر«ناقص» باشند، وگرنه داده کافی نیست."""
    checks: list[dict] = []

    def add(name: str, ok: bool, detail: str) -> None:
        checks.append({"check": name, "ok": ok, "detail": detail})

    def get(marker: str):
        for path, payload in responses.items():
            if marker in path:
                return payload
        return None

    volume = get("/volume")
    muscles = volume.get("muscles") if isinstance(volume, dict) else None
    add(
        "volume_report_has_muscles",
        isinstance(muscles, list) and len(muscles) >= 3,
        f"muscles={len(muscles) if isinstance(muscles, list) else 'missing'}",
    )

    readiness = get("/readiness")
    ready = readiness.get("readiness") if isinstance(readiness, dict) else None
    add(
        "readiness_report_computed",
        isinstance(ready, dict) and bool(ready),
        f"readiness={'computed' if isinstance(ready, dict) and ready else 'missing'}",
    )

    trend = get("/trend")
    state = trend.get("data_state") if isinstance(trend, dict) else None
    add(
        "jp7_trend_has_measurements",
        bool(state) and state != "insufficient_measurements",
        f"data_state={state}",
    )

    programs = get("/programs/member/")
    add(
        "member_programs_present",
        (n := _list_len(programs)) is not None and n >= 2,
        f"programs={_list_len(programs)}",
    )

    checkins = get("/members/me/checkins")
    add(
        "checkin_history_present",
        (n := _list_len(checkins)) is not None and n >= 20,
        f"checkins={_list_len(checkins)}",
    )

    classes = get("/classes")
    add(
        "classes_present",
        (n := _list_len(classes)) is not None and n >= 6,
        f"classes={_list_len(classes)}",
    )

    library = get("/library/exercises")
    add(
        "exercise_library_present",
        (n := _list_len(library)) is not None and n >= 17,
        f"exercises={_list_len(library)}",
    )
    return checks


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True)
    parser.add_argument("--port", type=int, default=8099)
    args = parser.parse_args()

    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    db_path = Path("/tmp/mp-audit-query-probe.db")
    db_path.unlink(missing_ok=True)

    os.environ.setdefault("MP_ENVIRONMENT", "development")
    os.environ.setdefault("MP_ALLOW_DEV_OTP_ECHO", "true")
    os.environ.setdefault("MP_SMS_PROVIDER", "dev")
    os.environ["MP_DATABASE_URL"] = f"sqlite:///{db_path}"
    sys.path.insert(0, str(BACKEND))

    import uvicorn
    from sqlalchemy import event
    from sqlalchemy.engine import Engine

    statements: list[dict] = []

    @event.listens_for(Engine, "before_cursor_execute")
    def _record(conn, cursor, statement, parameters, context, executemany):
        statements.append({"sql": _normalize(statement), "raw": statement[:200]})

    result: dict = {"db": str(db_path), "endpoints": [],
                    "n_plus_one_repeats": N_PLUS_ONE_REPEATS,
                    "query_budget": QUERY_BUDGET,
                    "min_data": MIN_DATA}
    try:
        data_counts = _seed()
    except Exception as exc:  # noqa: BLE001 — شکست seed یعنی دادهٔ واقعی نداریم
        result["error"] = f"seed failed: {type(exc).__name__}: {exc}"
        result["data_sufficient"] = False
        out_path.write_text(json.dumps(result, ensure_ascii=False, indent=1))
        return 1
    result["data"] = data_counts
    del statements[:]  # نوشتن seed بخشی از اندازه‌گیری درخواست‌ها نیست

    from app.main import app

    base = f"http://127.0.0.1:{args.port}"
    result["base"] = base
    server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=args.port,
                                           log_level="warning"))
    thread = threading.Thread(target=server.run, daemon=True)
    thread.start()
    ok = False
    responses: dict[str, object] = {}
    try:
        if not _wait(base):
            result["error"] = "api did not become healthy"
            out_path.write_text(json.dumps(result, ensure_ascii=False, indent=1))
            return 1

        phone = TARGET_PHONE
        _, raw = _call("POST", f"{base}/api/v1/auth/otp/request", body={"phone": phone})
        code = json.loads(raw).get("dev_code") if raw else None
        if not code:
            result["error"] = "dev OTP echo is off; no session"
            out_path.write_text(json.dumps(result, ensure_ascii=False, indent=1))
            return 1
        _, raw = _call("POST", f"{base}/api/v1/auth/otp/verify",
                       body={"phone": phone, "code": code})
        token = json.loads(raw).get("access_token")
        member_id = None
        status, raw = _call("GET", f"{base}/api/v1/members/me", token)
        if status == 200:
            member_id = json.loads(raw).get("id")
        result["login"] = {"token": bool(token), "member_id": member_id}

        paths = [
            "/api/v1/members/me",
            "/api/v1/classes",
            "/api/v1/library/exercises",
            "/api/v1/members/memberships/plans",
        ]
        if member_id is not None:
            paths += [
                f"/api/v1/members/{member_id}/memberships",
                f"/api/v1/programs/member/{member_id}",
                f"/api/v1/programs/member/{member_id}/readiness",
                f"/api/v1/programs/member/{member_id}/volume",
                f"/api/v1/assessments/jp7/member/{member_id}/trend",
                "/api/v1/members/me/checkins",
            ]
        for path in paths:
            start_index = len(statements)
            began = time.monotonic()
            status, body = _call("GET", base + path, token)
            elapsed = round((time.monotonic() - began) * 1000, 1)
            new = statements[start_index:]
            shapes: dict[str, int] = {}
            for item in new:
                shapes[item["sql"]] = shapes.get(item["sql"], 0) + 1
            repeated = {shape: n for shape, n in shapes.items() if n >= N_PLUS_ONE_REPEATS}
            if status == 200 and body:
                with contextlib.suppress(json.JSONDecodeError):
                    responses[path] = json.loads(body)
            result["endpoints"].append({
                "path": path, "status": status, "ms": elapsed,
                "queries": len(new), "distinct_shapes": len(shapes),
                "repeated_shapes": len(repeated),
                "over_budget": len(new) > QUERY_BUDGET,
                "sample_repeat": (max(repeated.items(), key=lambda kv: kv[1])[0][:160]
                                  if repeated else None),
            })
        ok = True
    finally:
        server.should_exit = True
        with contextlib.suppress(Exception):
            thread.join(timeout=20)
        served = [e for e in result["endpoints"] if 200 <= e["status"] < 300]
        result["served"] = len(served)
        result["requested"] = len(result["endpoints"])
        result["n_plus_one"] = sum(e["repeated_shapes"] for e in result["endpoints"])
        result["over_budget"] = sum(1 for e in result["endpoints"] if e["over_budget"])

        # کفایت داده: آستانهٔ ردیف‌ها + پاسخ‌های غیرخالی/غیرناقص
        counts = result.get("data") or {}
        volume_checks = [
            {"check": name, "ok": int(counts.get(name) or 0) >= minimum,
             "detail": f"{name}={counts.get(name)} (min {minimum})"}
            for name, minimum in MIN_DATA.items()
        ]
        volume_checks += _payload_checks(responses)
        result["data_checks"] = volume_checks
        failing = [c for c in volume_checks if not c["ok"]]
        result["data_sufficient"] = not failing and bool(counts)
        result["insufficient_data"] = [c["detail"] for c in failing]
        out_path.write_text(json.dumps(result, ensure_ascii=False, indent=1))
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
