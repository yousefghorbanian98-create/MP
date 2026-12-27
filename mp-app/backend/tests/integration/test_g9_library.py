"""G9 — کتابخانهٔ حرکات با تصویر: API و فایل واقعی."""

from __future__ import annotations

import itertools

import pytest
from fastapi.testclient import TestClient

from app.config import settings

_counter = itertools.count(979501)


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/g9.db")
    from db.base import init_db, reset_engine

    reset_engine()
    init_db()
    limiter.reset()
    from cache.store import InMemoryCache, reset_cache

    reset_cache(InMemoryCache())
    app = __import__("app.main", fromlist=["create_app"]).create_app()
    with TestClient(app) as c:
        yield c
    reset_engine()


@pytest.fixture()
def member_headers(client):
    from app.security.jwt import create_access_token
    from db.base import get_session_factory
    from db.models import Exercise, Member, User

    n = next(_counter)
    with get_session_factory()() as s:
        u = User(phone=f"09{n:09d}", full_name=f"m{n}", role="member")
        s.add(u)
        s.commit()
        s.add(Member(user_id=u.id, gender="male", goal="x", branch_id=1))
        s.commit()
        # کاتالوگ + تصاویر همان‌طور که اسکریپت واقعی می‌سازد
        for eid in range(1, 18):
            s.add(
                Exercise(
                    id=eid,
                    external_id=f"ex_{eid}",
                    name_fa="اسکوات پشت" if eid == 1 else f"حرکت {eid}",
                    name_en=f"ex {eid}",
                    muscle_group="legs" if eid % 2 else "chest_shoulders",
                    video_url=f"/static/exercises/{eid}_0.jpg",
                )
            )
        s.commit()
        return {"Authorization": f"Bearer {create_access_token(u.id, u.role)}"}


def test_every_library_exercise_has_a_real_image(client: TestClient, member_headers: dict) -> None:
    """هر حرکت باید تصویر داشته باشد و آن تصویر واقعاً از اپ سرو شود.

    باگ قبلی: `video_url` همیشه `` بود، پس یک فیلد دکوراتیو بود.
    """
    res = client.get("/api/v1/library/exercises", headers=member_headers)
    assert res.status_code == 200, res.text
    items = res.json()
    assert len(items) >= 17

    without_image = [i["name_fa"] for i in items if not i["image_url"]]
    assert not without_image, f"حرکت بدون تصویر: {without_image}"

    for item in items:
        img = client.get(item["image_url"]) if item["image_url"].startswith("/") else None
        assert img is not None, "مسیر تصویر باید داخلی باشد (بدون hotlink)"
        assert img.status_code == 200, item["image_url"]
        assert img.headers["content-type"] == "image/jpeg"
        assert img.content[:2] == b"\xff\xd8", "فایل باید JPEG واقعی باشد"
        alt = client.get(item["image_url_alt"])
        assert alt.status_code == 200, item["image_url_alt"]


def test_library_filters_work(client: TestClient, member_headers: dict) -> None:
    all_items = client.get("/api/v1/library/exercises", headers=member_headers).json()
    pushed = client.get(
        "/api/v1/library/exercises?muscle_group=chest_shoulders", headers=member_headers
    ).json()
    assert pushed, "گروه عضلانی باید حداقل یک عضو داشته باشد"
    assert len(pushed) < len(all_items)
    assert all(i["muscle_group"] == "chest_shoulders" for i in pushed)

    found = client.get("/api/v1/library/exercises?q=اسکوات", headers=member_headers).json()
    assert any("اسکوات" in i["name_fa"] for i in found)


def test_library_pagination_is_stable_and_filters_before_paging(
    client: TestClient, member_headers: dict
) -> None:
    first = client.get("/api/v1/library/exercises?limit=5", headers=member_headers)
    second = client.get("/api/v1/library/exercises?limit=5&offset=5", headers=member_headers)
    assert first.status_code == second.status_code == 200
    assert [row["exercise_id"] for row in first.json()] == [1, 2, 3, 4, 5]
    assert [row["exercise_id"] for row in second.json()] == [6, 7, 8, 9, 10]

    filtered = client.get(
        "/api/v1/library/exercises?muscle_group=legs&limit=3&offset=2", headers=member_headers
    )
    assert filtered.status_code == 200
    assert [row["exercise_id"] for row in filtered.json()] == [5, 7, 9]
    assert client.get("/api/v1/library/exercises?offset=100", headers=member_headers).json() == []


@pytest.mark.parametrize("offset", [-1, 1_000_001])
def test_library_rejects_invalid_offsets(
    client: TestClient, member_headers: dict, offset: int
) -> None:
    response = client.get(f"/api/v1/library/exercises?offset={offset}", headers=member_headers)
    assert response.status_code == 422


def test_library_projects_only_contract_columns(client: TestClient, member_headers: dict) -> None:
    from sqlalchemy import event

    from db.base import get_engine

    statements: list[str] = []

    def capture(_conn, _cursor, statement, _parameters, _context, _executemany):
        if "FROM exercises" in statement:
            statements.append(statement)

    engine = get_engine()
    event.listen(engine, "before_cursor_execute", capture)
    try:
        response = client.get("/api/v1/library/exercises?limit=2&offset=1", headers=member_headers)
    finally:
        event.remove(engine, "before_cursor_execute", capture)
    assert response.status_code == 200
    assert [row["exercise_id"] for row in response.json()] == [2, 3]
    assert len(statements) == 1
    query = statements[0]
    for field in (
        "id",
        "name_fa",
        "name_en",
        "muscle_group",
        "equipment",
        "difficulty",
        "instructions_fa",
        "video_url",
    ):
        assert f"exercises.{field}" in query
    for field in ("external_id", "contraindications", "created_at", "updated_at"):
        assert f"exercises.{field}" not in query
    assert "LIMIT" in query and "OFFSET" in query


def test_unknown_exercise_is_404(client: TestClient, member_headers: dict) -> None:
    assert client.get("/api/v1/library/exercises/99999", headers=member_headers).status_code == 404


def test_library_requires_auth(client: TestClient) -> None:
    assert client.get("/api/v1/library/exercises").status_code == 401


@pytest.mark.parametrize("exercise_id", [1, 7, 17])
def test_single_exercise_payload(
    client: TestClient, member_headers: dict, exercise_id: int
) -> None:
    res = client.get(f"/api/v1/library/exercises/{exercise_id}", headers=member_headers)
    assert res.status_code == 200
    body = res.json()
    assert body["exercise_id"] == exercise_id
    assert body["name_fa"]
    assert body["image_url"] == f"/static/exercises/{exercise_id}_0.jpg"


# ── M60/R6 — انیمیشن اجرای حرکت (GIF از دو فریم) ──
def test_exercise_exposes_gif_only_when_file_exists(
    client: TestClient, member_headers: dict
) -> None:
    """`gif_url` باید فقط وقتی پر شود که فایل واقعاً روی دیسک باشد.

    باگ واقعی هنگام افزودن این قابلیت: نسخهٔ اول مسیر را بدون بررسی وجود
    فایل برمی‌گرداند و کلاینت تصویر شکسته می‌گرفت.
    """
    from pathlib import Path

    rows = client.get("/api/v1/library/exercises", headers=member_headers).json()
    assert rows, "کتابخانه خالی است"
    static = Path(__file__).resolve().parents[2] / "static" / "exercises"
    for row in rows:
        if row["gif_url"]:
            name = row["gif_url"].rsplit("/", 1)[-1]
            assert (static / name).is_file(), f"gif_url وعده داده ولی فایل نیست: {row['gif_url']}"


def _count_gif_frames(data: bytes) -> int:
    """شمارش فریم‌ها با پیمایش ساختار بلوک‌های GIF.

    چرا نه `data.count(b"\x2c")`: بایت ۰x2C می‌تواند داخل دادهٔ فشردهٔ LZW هم
    بیاید و شمردن ساده، عددی تصادفی می‌دهد. این تابع بلوک‌ها را به ترتیب
    می‌خواند و فقط جداکننده‌های تصویر واقعی را می‌شمارد.
    """
    if data[:6] not in (b"GIF89a", b"GIF87a"):
        raise ValueError("امضای GIF نیست")
    pos = 6
    packed = data[pos + 4]
    pos += 7
    if packed & 0x80:  # جدول رنگ سراسری
        pos += 3 * (2 ** ((packed & 0x07) + 1))

    def skip_blocks(i: int) -> int:
        while True:
            size = data[i]
            i += 1
            if size == 0:
                return i
            i += size

    frames = 0
    while pos < len(data):
        marker = data[pos]
        if marker == 0x3B:  # پایان فایل
            break
        if marker == 0x21:  # افزونه (GCE / comment / app)
            pos = skip_blocks(pos + 2)
            continue
        if marker == 0x2C:  # جداکنندهٔ تصویر
            local = data[pos + 9]
            pos += 10
            if local & 0x80:
                pos += 3 * (2 ** ((local & 0x07) + 1))
            pos = skip_blocks(pos + 1)  # +1 برای بایت حداقل طول کد LZW
            frames += 1
            continue
        raise ValueError(f"بلوک ناشناختهٔ GIF: 0x{marker:02X}")
    return frames


def test_gif_is_a_real_animated_gif() -> None:
    """فایل GIF باید چند فریم و حلقه‌دار باشد، نه یک تصویر ثابت با پسوند gif.

    پارس با کد خودمان، نه Pillow: Pillow وابستگی بک‌اند نیست و نسخهٔ اول این
    تست در CI با `ModuleNotFoundError: No module named 'PIL'` شکست.
    """
    from pathlib import Path

    static = Path(__file__).resolve().parents[2] / "static" / "exercises"
    gifs = sorted(static.glob("*.gif"))
    assert len(gifs) >= 10, f"GIF حرکات کم است: {len(gifs)}"
    for g in gifs[:3]:
        data = g.read_bytes()
        frames = _count_gif_frames(data)
        assert frames > 5, f"{g.name}: فقط {frames} فریم — انیمیشن نیست"
        assert b"NETSCAPE2.0" in data, f"{g.name}: حلقهٔ تکرار ندارد"
        assert g.stat().st_size < 600_000, (
            f"{g.name}: {g.stat().st_size / 1024:.0f}KB خیلی سنگین است"
        )
