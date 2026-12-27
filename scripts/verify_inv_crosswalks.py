#!/usr/bin/env python3
"""پذیرشِ crosswalkهای INV-01…INV-08 — هر ادعا باید با همین checkout بخواند.

# چرا این گیت لازم است

`INV-02` و `INV-03` یک crosswalk تولید می‌کنند و `verify_crosswalk_digests.py` فقط
می‌سنجد که **digest منابع** با فایل‌ها می‌خواند. اما خودِ خروجی ساختاری بود که هیچ
گیتی نمی‌خواند: کافی بود کسی یک `status` را دستی به `DONE` عوض کند، یک route را
حذف کند، یا endpointی را در artifact بنویسد که در `routes.json` نیست — و هیچ‌چیز
قرمز نمی‌شد. همین‌طور `INV-01/06/07/08` فقط «سند» بودند: snapshot، نقشهٔ actor،
baseline CI و مرز native هیچ آزمونِ واگرایی نداشتند.

این اسکریپت همان ادعاها را به **۸ بررسی ماشینی** تبدیل می‌کند؛ هر بررسی در صورت
رانش `exit 1` می‌دهد و در `mp-app/backend/tests/integration/test_inv_acceptance_gate.py`
(گیت `INV_CROSSWALK_ACCEPTANCE`) هم صدا زده می‌شود.

# چه چیزی بررسی می‌شود

- **INV-01** snapshot: فایل snapshot جاری باید `branch=`/`HEAD=`/`git_version=` داشته باشد و
  `HEAD` ثبت‌شده در همین مخزن **وجود** داشته و ancestor همین HEAD باشد. snapshot جعلی = قرمز.
- **INV-02** member crosswalk: هر `files[]` موجود، هر `apis_used[]` واقعاً در `routes.json`،
  هر ردیف `key`/`reason` غیرخالی، `status` از واژگان، و `meta.sources` با SHA-256 فایل‌ها برابر.
- **INV-03** staff crosswalk: همان‌ها + `route` هر ردیف باید `staffPath(key)` باشد و مجموعهٔ
  کلیدها با `PAGE_IDS` در `appStore.ts` **دو طرفه** برابر باشد (صفحهٔ بدون ردیف = قرمز).
- **INV-04** واژگان چهارگانه: هیچ status خارج از `CURRENT|GAP|TARGET|BLOCKED|PARTIAL_REVIEW`؛
  ردیف `CURRENT` بدون `roles` و `tests` ممنوع؛ ردیف `GAP`/`BLOCKED` بدون دلیل ممنوع.
- **INV-05** دادهٔ ساختگی: `?? 0` (تبدیل «نامعلوم» به صفر)، فایل `*mock*`/`*fake*`، و
  `Math.random(` در `pages/`/`components/` ممنوع.
- **INV-06** نقشهٔ actor: `roles` هر صفحهٔ staff باید با `PAGE_RULES` در `roleNav.ts` برابر باشد
  (دو طرفه) — تغییر نقش‌ها بدون بازتولید crosswalk = قرمز.
- **INV-07** baseline CI: jobهای لازم حاضر، هیچ‌کدام `if: false`/`continue-on-error: true` ندارند،
  و artifact baseline با `SHA=`/`run=` موجود است.
- **INV-08** مرز native: `mp-app/client/pubspec.yaml`، حداقل ۴۰ فایل Dart، `web.yml` با flutter،
  و jobهای `client-flutter`/`client-pinned` با `flutter test`/`flutter build` و بدون `if: false`.

خروجی: در هر خطا `<INV-0x>: ...` و در پایان `exit 1`. هیچ محتوای حساسی چاپ نمی‌شود.

استفاده:

    python3 scripts/verify_inv_crosswalks.py                 # همه
    python3 scripts/verify_inv_crosswalks.py --only INV-05   # یکی
"""

# ruff: noqa: S603 — تنها فرمان‌های ثابت git (cat-file/merge-base) اجرا می‌شود
from __future__ import annotations

import argparse
import base64
import hashlib
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "evidence"
STUDIO = ROOT / "mp-app" / "studio"
BACKEND = ROOT / "mp-app" / "backend"
CLIENT = ROOT / "mp-app" / "client"

STATUSES = ("CURRENT", "GAP", "TARGET", "BLOCKED", "PARTIAL_REVIEW")
MEMBER_CROSSWALK = (
    EVIDENCE / "2026-11-27" / "INV-02" / "member-capability-crosswalk.json"
)
STAFF_CROSSWALK = EVIDENCE / "2026-11-27" / "INV-03" / "staff-page-crosswalk.json"
SNAPSHOTS = (
    EVIDENCE / "2026-11-23" / "INV-01" / "current-snapshot.txt",
    EVIDENCE / "2026-11-27" / "INV-01" / "current-snapshot.txt",
    # ۲۰۲۶-۱۲-۱۱: snapshot تازه از همین checkout. قبلی HEAD یک merge محلی
    # push‌نشده را ثبت کرده بود که در این clone نیست؛ آن سند تاریخی می‌ماند و
    # ادعای جاری این snapshot است (SHA همین شاخه).
    EVIDENCE / "2026-12-11" / "INV-01" / "current-snapshot.txt",
    # ۲۰۲۶-۱۲-۲۱: شاخهٔ جاری از main منشعب شده و snapshot 2026-12-11 روی main بود؛
    # ادعای جاری این snapshot از همین checkout است.
    EVIDENCE / "2026-12-21" / "INV-01" / "current-snapshot.txt",
)
BASELINE = EVIDENCE / "2026-11-27" / "BASELINE-CI" / "ci-baseline.md"
REQUIRED_JOBS = (
    "secret-scan",
    "docs",
    "backend",
    "studio",
    "client-flutter",
    "live-contract",
    "client-pinned",
)

# تعداد ردیف‌ها عمداً قفل است: تغییر تعداد یک تصمیم است، نه اتفاق. اگر crosswalk
# واقعاً باید ردیف تازه بگیرد، همین ثابت هم در همان commit عوض می‌شود و در diff دیده می‌شود.
MEMBER_ROWS = 17
STAFF_ROWS = 16  # F10-20: صفحهٔ مستقل پرداخت کارکنان (/staff/payments)
MIN_DART_FILES = 40


def sh(*args: str) -> str | None:
    try:
        result = subprocess.run(
            args, cwd=ROOT, capture_output=True, text=True, check=False
        )
    except OSError:
        return None
    return result.stdout.strip() if result.returncode == 0 else None


def load_json(path: Path) -> tuple[dict | None, list[str]]:
    if not path.is_file():
        return None, [f"فایل موجود نیست: {path.relative_to(ROOT)}"]
    try:
        return json.loads(path.read_text(encoding="utf-8")), []
    except json.JSONDecodeError as exc:
        return None, [f"{path.relative_to(ROOT)}: JSON خراب ({exc})"]


def norm_path(value: str) -> str:
    return re.sub(r"\{[^}]+\}", "{}", value)


def route_inventory() -> set[str]:
    data = json.loads((BACKEND / "api" / "routes.json").read_text(encoding="utf-8"))
    return {norm_path(path) for path in data["paths"]}


def recorded_hex(value: object) -> str | None:
    if not isinstance(value, str) or not value:
        return None
    if value.startswith("sha256_b64:"):
        encoded = value.split(":", 1)[1]
        padding = "=" * (-len(encoded) % 4)
        try:
            raw = base64.urlsafe_b64decode(encoded + padding)
        except (ValueError, TypeError):
            return None
        return raw.hex() if len(raw) == 32 else None
    candidate = value.split(":", 1)[1] if value.startswith("sha256:") else value
    if len(candidate) != 64 or any(
        ch not in "0123456789abcdef" for ch in candidate.lower()
    ):
        return None
    return candidate.lower()


def check_sources(data: dict, label: str) -> list[str]:
    problems: list[str] = []
    sources = (data.get("meta") or {}).get("sources") or {}
    for rel, recorded in sources.items():
        target = ROOT / "mp-app" / rel
        if not target.is_file():
            problems.append(f"{label}: منبع «{rel}» موجود نیست")
            continue
        actual = hashlib.sha256(target.read_bytes()).hexdigest()
        if recorded_hex(recorded) != actual:
            problems.append(
                f"{label}: digest «{rel}» با checkout نمی‌خواند ({actual[:12]})"
            )
    if not sources:
        problems.append(f"{label}: meta.sources خالی است — ادعای منبع بدون شاهد")
    return problems


def page_ids() -> list[str]:
    text = (STUDIO / "src" / "stores" / "appStore.ts").read_text(encoding="utf-8")
    match = re.search(r"PAGE_IDS\s*=\s*\[(.*?)\]\s*as const", text, re.S)
    if not match:
        return []
    return re.findall(r'"([a-z_]+)"', match.group(1))


def page_rules() -> dict[str, list[str]]:
    text = (STUDIO / "src" / "lib" / "roleNav.ts").read_text(encoding="utf-8")
    aliases: dict[str, list[str]] = {}
    for name, body in re.findall(
        r"const\s+(\w+):\s*readonly Role\[\]\s*=\s*\[(.*?)\]", text, re.S
    ):
        aliases[name] = re.findall(r'"([a-z_]+)"', body)
    rules: dict[str, list[str]] = {}
    for name, body in re.findall(r"(\w+):\s*\{\s*roles:\s*(\[[^\]]*\]|\w+)", text):
        if body.startswith("["):
            rules[name] = re.findall(r'"([a-z_]+)"', body)
        else:
            rules[name] = aliases.get(body, [])
    return rules


def ci_text() -> str:
    return (ROOT / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8")


def job_block(text: str, job: str) -> str | None:
    match = re.search(
        rf"^  {re.escape(job)}:\n(.*?)(?=^  [a-z-]+:\n|\Z)", text, re.S | re.M
    )
    return match.group(1) if match else None


def step_blocks(text: str) -> list[tuple[str, list[str]]]:
    """گام‌های `ci.yml` را به (نام، خطوط) می‌شکند — برای بررسی ساختار، نه grep.

    یک بار همین‌جا خطا شد: درج «name» تازه بالای یک `run:` موجود، آن run را داخل گام
    اشتباهی انداخت؛ YAML خطا نداد (کلید تکراری ⇒ آخری برنده) و job سبزِ بی‌اثر شد.
    """
    blocks: list[tuple[str, list[str]]] = []
    current: list[str] = []
    name = ""
    for line in text.splitlines():
        if line.startswith("      - "):
            if current:
                blocks.append((name, current))
            current = [line]
            name = line[8:].strip()
            name = name.removeprefix("name:").strip()
        elif current:
            current.append(line)
    if current:
        blocks.append((name, current))
    return blocks


def step_block(text: str, prefix: str) -> str | None:
    for name, lines in step_blocks(text):
        wanted = prefix.removeprefix("- name: ").strip()
        if name.startswith(wanted):
            return "\n".join(lines)
    return None


def step_structure_problems(text: str) -> list[str]:
    """هیچ گامی نباید کلید تکراری در سطح خودش داشته باشد (run دوبار = گام بی‌اثر)."""
    problems: list[str] = []
    for name, lines in step_blocks(text):
        keys = [
            match.group(1)
            for line in lines
            if (match := re.match(r"^        ([a-z][a-z-]*):", line))
        ]
        duplicates = sorted({key for key in keys if keys.count(key) > 1})
        if duplicates:
            problems.append(
                f"INV-07: گام «{name[:50]}» کلید تکراری دارد {duplicates} — یکی از آن‌ها بی‌اثر است"
            )
    return problems


def check_inv01() -> list[str]:
    """snapshot جاری باید قابل‌حل باشد؛ snapshot تاریخی فقط ساختاری سنجیده می‌شود.

    snapshot تاریخی (`2026-11-23`) عمداً HEAD یک merge محلیِ push‌نشده را ثبت کرده است؛
    «نبودِ آن commit» خودش یافتهٔ ثبت‌شده است، نه رانش. ادعای جاری همان snapshot تازه است.
    """
    problems: list[str] = []
    current = SNAPSHOTS[-1]
    for snapshot in SNAPSHOTS:
        if not snapshot.is_file():
            problems.append(
                f"INV-01: snapshot موجود نیست: {snapshot.relative_to(ROOT)}"
            )
            continue
        text = snapshot.read_text(encoding="utf-8")
        for key in ("branch=", "HEAD=", "git_version="):
            if key not in text:
                problems.append(f"INV-01: {snapshot.name} کلید {key} را ندارد")
        head = re.search(r"^HEAD=([0-9a-f]{40})$", text, re.M)
        if not head:
            problems.append(f"INV-01: {snapshot.name} HEAD کامل ۴۰-نویسه‌ای ندارد")
            continue
        sha = head.group(1)
        if snapshot != current:
            continue  # ثبت تاریخی: فقط شکل و کلیدها
        if sh("git", "rev-parse", "--is-shallow-repository") == "true":
            # CI با fetch-depth کم اجرا می‌شود؛ نبودِ commit در clone کم‌عمق «رانش» نیست.
            # اعلام می‌شود، نه پنهان.
            print(
                f"NOTE INV-01: clone کم‌عمق است؛ ancestor بودن {sha[:12]} قابل‌سنجش نیست "
                "(در checkout کامل سنجیده می‌شود)"
            )
            continue
        if sh("git", "cat-file", "-e", f"{sha}^{{commit}}") is None:
            problems.append(f"INV-01: HEAD ثبت‌شده {sha[:12]} در این مخزن نیست")
        elif sh("git", "merge-base", "--is-ancestor", sha, "HEAD") is None:
            problems.append(f"INV-01: HEAD ثبت‌شده {sha[:12]} ancestor همین HEAD نیست")
    return problems


def check_inv02() -> list[str]:
    data, problems = load_json(MEMBER_CROSSWALK)
    if data is None:
        return problems
    rows = data.get("rows") or []
    problems += check_sources(data, "INV-02")
    if len(rows) != MEMBER_ROWS:
        problems.append(f"INV-02: {len(rows)} ردیف، انتظار {MEMBER_ROWS}")
    inventory = route_inventory()
    for row in rows:
        key = row.get("key") or "?"
        if not row.get("key"):
            problems.append("INV-02: ردیف بدون key")
        if not row.get("files"):
            problems.append(f"INV-02: «{key}» فایل ندارد")
        for rel in row.get("files") or []:
            if not (ROOT / rel).is_file():
                problems.append(f"INV-02: «{key}» فایل ناموجود: {rel}")
        if not row.get("reason"):
            problems.append(f"INV-02: «{key}» بدون دلیل/شاهد")
        for api in row.get("apis_used") or []:
            if norm_path(api) not in inventory:
                problems.append(
                    f"INV-02: «{key}» endpoint ناموجود در routes.json: {api}"
                )
    return problems


def check_inv03() -> list[str]:
    data, problems = load_json(STAFF_CROSSWALK)
    if data is None:
        return problems
    rows = data.get("rows") or []
    problems += check_sources(data, "INV-03")
    if len(rows) != STAFF_ROWS:
        problems.append(f"INV-03: {len(rows)} ردیف، انتظار {STAFF_ROWS}")
    inventory = route_inventory()
    ids = page_ids()
    keys = [row.get("key") for row in rows]
    if set(keys) != set(ids):
        only_cross = sorted(set(keys) - set(ids))
        only_pages = sorted(set(ids) - set(keys))
        problems.append(
            f"INV-03: کلیدها با PAGE_IDS برابر نیستند (+{only_cross} / -{only_pages})"
        )
    for row in rows:
        key = row.get("key") or "?"
        if row.get("route") != f"/staff/{key}":
            problems.append(
                f"INV-03: «{key}» route باید /staff/{key} باشد، هست {row.get('route')}"
            )
        if not row.get("reason"):
            problems.append(f"INV-03: «{key}» بدون دلیل/شاهد")
        for rel in row.get("files") or []:
            if not (ROOT / rel).is_file():
                problems.append(f"INV-03: «{key}» فایل ناموجود: {rel}")
        for api in row.get("apis_used") or []:
            if norm_path(api) not in inventory:
                problems.append(
                    f"INV-03: «{key}» endpoint ناموجود در routes.json: {api}"
                )
    return problems


def check_inv04() -> list[str]:
    problems: list[str] = []
    for path, label in (
        (MEMBER_CROSSWALK, "INV-04/member"),
        (STAFF_CROSSWALK, "INV-04/staff"),
    ):
        data, read_problems = load_json(path)
        problems += read_problems
        if data is None:
            continue
        for row in data.get("rows") or []:
            key = row.get("key") or "?"
            status = row.get("status")
            if status not in STATUSES:
                problems.append(f"{label}: «{key}» status خارج از واژگان: {status}")
            if status == "CURRENT" and not (row.get("roles") and row.get("tests")):
                problems.append(
                    f"{label}: «{key}» CURRENT بدون roles/tests — ادعای بی‌شاهد"
                )
            if status in {"GAP", "BLOCKED"} and not row.get("reason"):
                problems.append(f"{label}: «{key}» {status} بدون دلیل")
    return problems


# ── INV-05: قاعدهٔ معکوس‌شده (تصحیح مالک، دور ۱۶) ─────────────────────────────
# قاعدهٔ اول «فقط کلیدهای پولی/امتیازی» بود و همین باعث شد `data.readiness?.value ?? 0`
# سبز رد شود. حالا **هر** `?? 0` در `src` ممنوع است، مگر این‌که (فایل، قطعه‌کد) با دلیل
# صریح این‌جا باشد. قطعه‌کد عیناً باید در همان خط باشد؛ اگر کسی عبارت را عوض کند،
# دیگر allowlist نیست و گیت قرمز می‌شود تا دوباره داوری شود.
ALLOWED_ZERO_DEFAULTS: dict[tuple[str, str], str] = {
    (
        "mp-app/studio/src/components/ExerciseLibrary.tsx",
        "(map.get(r.muscle_group) ?? 0) + 1",
    ): "شمارندهٔ محلیِ گروه‌بندی فهرست است، نه عدد سرور؛ صفر یعنی «اولین عضو گروه».",
    (
        "mp-app/studio/src/components/FoodLibrary.tsx",
        "(map.get(r.category) ?? 0) + 1",
    ): "شمارندهٔ محلیِ گروه‌بندی فهرست است، نه عدد سرور؛ صفر یعنی «اولین عضو گروه».",
    (
        "mp-app/studio/src/components/SetFeedbackForm.tsx",
        'update("weight", numberFrom(next) ?? 0)',
    ): "ورودی کاربر است؛ فیلد خالی یعنی «وزن صفر ثبت شد»، نه نبودِ دادهٔ سرور.",
    (
        "mp-app/studio/src/components/SetFeedbackForm.tsx",
        'update("repsDone", numberFrom(next) ?? 0)',
    ): "ورودی کاربر است؛ فیلد خالی یعنی «تکرار صفر»، نه نبودِ دادهٔ سرور.",
}

ZERO_DEFAULT = re.compile(r"\?\?\s*0\b")


def check_inv05() -> list[str]:
    problems: list[str] = []
    src = STUDIO / "src"
    for path in sorted(src.rglob("*")):
        if path.suffix not in {".ts", ".tsx"} or not path.is_file():
            continue
        rel = path.relative_to(ROOT)
        if any(part in {"tests", "__tests__"} for part in path.parts):
            continue
        text = path.read_text(encoding="utf-8")
        for number, line in enumerate(text.splitlines(), start=1):
            if not ZERO_DEFAULT.search(line):
                continue
            snippet = " ".join(line.split())
            if any(
                rel_path == str(rel) and text_fragment in snippet
                for (rel_path, text_fragment) in ALLOWED_ZERO_DEFAULTS
            ):
                continue
            problems.append(
                f"INV-05: {rel}:{number} با ?? 0 نبودِ داده را صفر می‌کند و در "
                f"ALLOWED_ZERO_DEFAULTS نیست: {snippet[:90]}"
            )
        if re.search(r"Math\.random\(", text) and (
            "pages" in path.parts or "components" in path.parts
        ):
            problems.append(f"INV-05: {rel} عدد نمایش‌دادنی می‌سازد (Math.random)")
    for stray in list(src.rglob("*mock*")) + list(src.rglob("*fake*")):
        if stray.is_file():
            problems.append(f"INV-05: فایل ساختگی در src: {stray.relative_to(ROOT)}")
    return problems


def check_inv06() -> list[str]:
    problems: list[str] = []
    data, read_problems = load_json(STAFF_CROSSWALK)
    problems += read_problems
    if data is None:
        return problems
    rules = page_rules()
    if not rules:
        problems.append("INV-06: PAGE_RULES در roleNav.ts خوانده نشد")
        return problems
    rows = data.get("rows") or []
    for row in rows:
        key = row.get("key") or "?"
        declared = set(row.get("roles") or [])
        expected = set(rules.get(key) or [])
        if not expected:
            problems.append(f"INV-06: صفحهٔ «{key}» در PAGE_RULES نیست")
            continue
        if declared != expected:
            problems.append(
                f"INV-06: «{key}» roles با roleNav نمی‌خواند "
                f"(crosswalk={sorted(declared)} roleNav={sorted(expected)})"
            )
    crosswalk_keys = {row.get("key") for row in rows}
    for page in rules:
        if page not in crosswalk_keys:
            problems.append(f"INV-06: صفحهٔ «{page}» در crosswalk کارکنان نیست")
    return problems


def check_inv07() -> list[str]:
    problems: list[str] = []
    text = ci_text()
    for job in REQUIRED_JOBS:
        block = job_block(text, job)
        if block is None:
            problems.append(f"INV-07: job «{job}» در ci.yml نیست")
            continue
        if re.search(r"^    if:\s*(false|\${{ false }})", block, re.M):
            problems.append(f"INV-07: job «{job}» با if: false خاموش شده")
        # فقط «سطح job» ملاک است؛ step غیرمسدودکننده (ruff کامل) عمدی و مجاز است.
        if re.search(r"^    continue-on-error:\s*true", block, re.M):
            problems.append(f"INV-07: job «{job}» با continue-on-error:true بی‌اثر شده")
    # اتصال گیت باید یک step سالم باشد. یک بار همین‌جا خطا شد: درج «name» تازه،
    # خط `run:` گام قبلی را جابه‌جا کرد و job docs سبزِ بی‌اثر شد.
    problems += step_structure_problems(text)
    inv_step = step_block(text, "- name: INV crosswalk acceptance gate")
    if inv_step is None:
        problems.append("INV-07: گام «INV crosswalk acceptance gate» در ci.yml نیست")
    elif "scripts/verify_inv_crosswalks.py" not in inv_step:
        problems.append(
            "INV-07: گام INV به اسکریپت verify_inv_crosswalks.py اشاره نمی‌کند"
        )
    for job, needle in {
        "backend": "coverage_run.sh",
        "studio": "npm test",
        "secret-scan": "gitleaks",
    }.items():
        if needle not in (job_block(text, job) or ""):
            problems.append(f"INV-07: job «{job}» فرمان «{needle}» را ندارد")
    if not BASELINE.is_file():
        problems.append(f"INV-07: baseline موجود نیست: {BASELINE.relative_to(ROOT)}")
    else:
        body = BASELINE.read_text(encoding="utf-8")
        for key in ("SHA=", "run=", "backend=", "studio="):
            if key not in body:
                problems.append(f"INV-07: baseline کلید {key} را ندارد")
    return problems


def check_inv08() -> list[str]:
    problems: list[str] = []
    if not (CLIENT / "pubspec.yaml").is_file():
        problems.append("INV-08: mp-app/client/pubspec.yaml نیست")
    dart_files = (
        list((CLIENT / "lib").rglob("*.dart")) if (CLIENT / "lib").is_dir() else []
    )
    if len(dart_files) < MIN_DART_FILES:
        problems.append(f"INV-08: {len(dart_files)} فایل Dart < {MIN_DART_FILES}")
    web = ROOT / ".github" / "workflows" / "web.yml"
    if not web.is_file():
        problems.append("INV-08: .github/workflows/web.yml نیست")
    elif "flutter" not in web.read_text(encoding="utf-8"):
        problems.append("INV-08: web.yml هیچ step فلاتری ندارد")
    text = ci_text()
    for job, needles in (
        ("client-flutter", ("flutter analyze", "flutter test")),
        ("client-pinned", ("flutter build",)),
    ):
        block = job_block(text, job)
        if block is None:
            problems.append(f"INV-08: job «{job}» در ci.yml نیست")
            continue
        if re.search(r"^\s+if:\s*(false|\${{ false }})", block, re.M):
            problems.append(f"INV-08: job «{job}» خاموش شده (if: false)")
        for needle in needles:
            if needle not in block:
                problems.append(f"INV-08: job «{job}» گام «{needle}» را ندارد")
    return problems


def check_inv09() -> list[str]:
    """INV-09 — ماتریس پذیرش: هر operation در routes.json دقیقاً یک سبد و یک شاهد دارد."""
    spec = importlib.util.spec_from_file_location(
        "inv09_acceptance", ROOT / "scripts" / "inv09_acceptance.py"
    )
    if spec is None or spec.loader is None:  # pragma: no cover - فایل همیشه هست
        return ["INV-09: scripts/inv09_acceptance.py بارگذاری نشد"]
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return [f"INV-09: {problem}" for problem in module.check()]


CHECKS = {
    "INV-09": check_inv09,
    "INV-01": check_inv01,
    "INV-02": check_inv02,
    "INV-03": check_inv03,
    "INV-04": check_inv04,
    "INV-05": check_inv05,
    "INV-06": check_inv06,
    "INV-07": check_inv07,
    "INV-08": check_inv08,
}


def run_all(only: str | None = None) -> int:
    selected = {only: CHECKS[only]} if only else CHECKS
    failures = 0
    for name, check in selected.items():
        problems = check()
        if problems:
            failures += len(problems)
            for line in problems:
                print(line)
        else:
            print(f"OK {name}")
    if failures:
        print(f"INV acceptance FAILED: {failures} مشکل")
        return 1
    print(
        f"INV acceptance passed: {len(selected)} crosswalk/claim، همه با این checkout می‌خوانند."
    )
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="پذیرش INV-01…08")
    parser.add_argument("--only", choices=sorted(CHECKS), default=None)
    args = parser.parse_args(argv)
    return run_all(args.only)


if __name__ == "__main__":
    sys.exit(main())
