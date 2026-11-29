"""SEC-09 — منفی‌تست اجراییِ **همهٔ** سلول‌های (route × role) روی ماتریس SEC-01.

# چرا این فایل

`G1` (`test_staff_ownership_gate.py`) فقط ۶۶ مسیر staff-only را با نقش `member`
می‌سنجد: ۶۶ سلول از کل سلول‌ها. ماتریس SEC-01 (همهٔ operation‌های artifact × ۶ نقش) اعلام
سیاست است، نه رفتار HTTP. این فایل همان شکاف را می‌بندد و **همهٔ سلول‌ها** را با
یک درخواست واقعی می‌سنجد:

| نوع سلول | انتظار |
|---|---|
| policy می‌گوید «نه» (۲۴۹ سلول: ۲۴۳ نقش‌رد + ۶ مسیر token-only) | `401`/`403` — هر ۲۰۰/۲۰۴ یعنی نشت |
| policy می‌گوید «بله» (۷۲۹ سلول: ۶۸۱ نقش‌مجاز + ۴۸ مسیر عمومی) | `401` ممنوع؛ `403` فقط اگر در ratchet دلیل‌دار باشد |
| مسیر عمومی (anonymous always/may) | با توکن نقش هم نباید ۴۰۱/۴۰۳ بدهد |

# سه قاعدهٔ صادقانه

1. **مجوزهای شخصی داده می‌شوند:** ۱۹ operation با `grant:finance.*|reports.confidential`
   در لایهٔ grant گیت می‌شوند. این‌جا هر شش نقش آن مجوزها را دارند تا لایهٔ **نقش**
   جدا سنجیده شود؛ نبودِ grant در `QF-03` جدا آزموده می‌شود. اگر این‌ها را نمی‌دادیم،
   ۴۰۳ِ grant به‌اشتباه «باگ نقش» شمرده می‌شد.
2. **۴۰۳ روی سلول مجاز، ratchet است:** کنترل مالکیت داخل service (مثلاً member روی
   رکورد عضو دیگر) قانوناً ۴۰۳ می‌دهد. هر چنین سلولی باید در
   `ALLOWED_403_RATCHET` با دلیل ثبت شود؛ سلول تازه = قرمز.
3. **ماتریس از artifact می‌آید** (`api/routes.json`) — همان snapshot که SEC-01 و G1
   استفاده می‌کنند؛ ماتریس دومی ساخته نمی‌شود. یک تست هم‌خوانی artifact↔policy زنده
   دارد.

# چه چیزی اثبات نمی‌شود

- کنترل مالکیت درست/غلط بودن مقدار بازگشتی (فقط کد وضعیت).
- مجوز شخصی/انقضا، anonymous کور، job/export/file-level — جدا.
"""

from __future__ import annotations

import base64
import json
import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine

_BACKEND = Path(__file__).resolve().parents[2]
_ARTIFACT = _BACKEND / "api" / "routes.json"

ROLES: tuple[str, ...] = ("member", "coach", "reception", "manager", "admin", "super_admin")

# لایهٔ grant عمداً باز است تا لایهٔ نقش جدا سنجیده شود (بند ۱ بالا).
GRANTS_FOR_ALL = ("finance.read", "finance.write", "reports.confidential")

MACHINE_TOKEN_ONLY = {
    "GET /api/v1/metrics",
}

# G14 (دور ۱۱) — کدهای وضعیتی که یک سلول **مجاز** می‌تواند برگرداند.
# ۵xx هرگز «مجاز» نیست (یعنی crash/باگ) و ۴۰۱ هم نه (یعنی نشست/نقش رد شده)؛
# ۴۰۳ فقط از مسیر ratchet بالا می‌آید. هر کد تازه این‌جا باید با دلیل اضافه شود،
# وگرنه گیت G14 قرمز می‌شود (تعریف قفل‌شده است).
ALLOWED_STATUS = frozenset({200, 201, 204, 400, 404, 409, 422})

# این operationها **وضعیت نشست را عوض می‌کنند** (logout/logout-all/refresh/revoke).
# اگر داخل sweep عمومی اجرا شوند، نشست همان نقش باطل و بقیهٔ سلول‌ها کاذب ۴۰۱ می‌شوند
# (این را در اجرای اول دیدم: ۵۸۲ سلول کاذب ۴۰۱). جدا و **آخر** سنجیده می‌شوند.
AUTH_STATE_OPS = {
    "POST /api/v1/auth/logout",
    "POST /api/v1/auth/logout-all",
    "POST /api/v1/auth/refresh",
    "DELETE /api/v1/auth/sessions/{session_id}",
}
SESSION_REVOKING_OPS = {
    "POST /api/v1/auth/logout",
    "POST /api/v1/auth/logout-all",
    "DELETE /api/v1/auth/sessions/{session_id}",
}

# سلول‌هایی که policy مجاز می‌داند ولی HTTP ۴۰۳ می‌دهد چون **مالکیت** یا وضعیت
# منبع (نه نقش) رد می‌کند. هر ردیف دلیل دارد؛ سلول تازه = قرمز.
ALLOWED_403_RATCHET: dict[str, str] = {
    # «role» را هم در کلید می‌آوریم تا مسیر برای همهٔ نقش‌ها بخشیده نشود.
    "DELETE /api/v1/face/enroll/{member_id} member": "کنترل مالکیت: member فقط ثبت چهرهٔ خودش",
    "GET /api/v1/assessments/member/{member_id} member": "کنترل مالکیت ارزیابی عضو",
    "GET /api/v1/assessments/jp7/member/{member_id}/trend member": "کنترل مالکیت ارزیابی عضو",
    "GET /api/v1/assessments/limb/member/{member_id}/report member": "کنترل مالکیت ارزیابی عضو",
    "GET /api/v1/axis-assessments/member/{member_id} member": "کنترل مالکیت ارزیابی عضو",
}


def _operations() -> list[dict]:
    return json.loads(_ARTIFACT.read_text(encoding="utf-8"))["operations"]


def _expectation(op: dict, role: str) -> str:
    key = f"{op['method']} {op['path']}"
    if key in MACHINE_TOKEN_ONLY:
        return "deny"
    if op["anonymous"] != "never":
        return "allow"
    if not op["roles"]:
        return "deny"
    return "allow" if role in op["roles"] else "deny"


def _cells() -> list[tuple[str, str, str, str]]:
    return [
        (op["method"], op["path"], role, _expectation(op, role))
        for op in _operations()
        for role in ROLES
    ]


_CELLS = _cells()


@pytest.fixture(scope="module")
def sec_client(tmp_path_factory):
    """کلاینت ماژول‌سطح: یک DB برای ۹۷۸ درخواست، نه ۹۷۸ DB."""
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    original = settings.database_url
    settings.database_url = f"sqlite:///{tmp_path_factory.mktemp('sec09')}/sec09.db"
    # G41/OPS-13: مسیر عمومی `push/public-key` بدون کلید VAPID **۵۰۳** می‌دهد
    # (fail-closed، عمداً). ماتریس نقش، وضعیت ۲xx/۴xx را می‌سنجد؛ پس در این
    # fixture قابلیت را روشن می‌کنیم تا سلول‌ها رفتار عادی داشته باشند — استثنا
    # در گیت اضافه نمی‌شود (۵۰۳ هرگز «مجاز» نمی‌شود).
    original_vapid = (settings.vapid_public_key, settings.vapid_private_key)
    settings.vapid_public_key = (
        base64.urlsafe_b64encode(b"\x04" + b"\x33" * 64).decode().rstrip("=")
    )
    settings.vapid_private_key = base64.urlsafe_b64encode(b"\x44" * 32).decode().rstrip("=")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    try:
        with TestClient(create_app()) as client:
            yield client
    finally:
        settings.database_url = original
        settings.vapid_public_key, settings.vapid_private_key = original_vapid
        reset_engine()


@pytest.fixture(scope="module")
def role_headers(sec_client):
    """یک **نشست واقعی** برای هر نقش (توکن بی‌sid در بیشتر مسیرها ۴۰۱ می‌گیرد).

    بند ۱: همهٔ نقش‌ها مجوزهای `finance.*`/`reports.confidential` را دارند تا لایهٔ
    نقش جدا از لایهٔ grant سنجیده شود. نشست از همان مکانیزم تولید می‌شود که
    `otp/verify` استفاده می‌کند (`sid` = هش refresh row).
    """
    from datetime import UTC, datetime, timedelta

    from app.security.jwt import create_access_token
    from db.models import AdminPermission, RefreshToken, User

    headers_by_role: dict[str, dict[str, str]] = {}
    with get_session_factory()() as s:
        for index, role in enumerate(ROLES, start=1):
            user = User(phone=f"0999{index:07d}", full_name=f"sec09-{role}", role=role)
            s.add(user)
            s.flush()
            for permission in GRANTS_FOR_ALL:
                s.add(AdminPermission(user_id=user.id, permission=permission, note="SEC-09"))
            session_hash = f"sec09-session-{role}-{index}"
            s.add(
                RefreshToken(
                    user_id=user.id,
                    token_hash=session_hash,
                    expires_at=datetime.now(UTC) + timedelta(hours=2),
                    device_info="sec09",
                )
            )
            s.commit()
            token = create_access_token(
                user.id, user.role, session_id=session_hash, auth_version=user.auth_version
            )
            headers_by_role[role] = {"Authorization": f"Bearer {token}"}
    return headers_by_role


def _url(path: str) -> str:
    return re.sub(r"\{[^}]+\}", "1", path)


# ── بدنهٔ معتبر برای سلول‌های «نه» ─────────────────────────────────────────────
# یافتهٔ واقعی ساخت این گیت: با بدنهٔ خالی، FastAPI اول **اعتبارسنجی بدنه** را
# انجام می‌دهد و ۲۲۲ برمی‌گرداند، پیش از آنکه guard نقش به ۴۰۳ برسد
# (`POST /admin/users/{user_id}/role` با نقش manager ⇒ 422). برای سنجش لایهٔ
# نقش باید بدنه‌ای بفرستیم که اعتبارسنجی را رد کند و درخواست به guard برسد.
# این خودش یک یافتهٔ ثبت‌شده است: ترتیب «اعتبارسنجی قبل از guard» برای نقش
# غیرمجاز ۴۲۲ می‌دهد، نه ۴۰۳ — نشت اطلاعاتی کوچک، بدون اجرای عملیات.

_OPENAPI: dict = {}
_BODY_CACHE: dict[str, dict] = {}


def _spec(sec_client) -> dict:
    if not _OPENAPI:
        _OPENAPI.update(sec_client.get("/openapi.json").json())
    return _OPENAPI


def _resolve(schema: dict, spec: dict, depth: int = 0) -> dict:
    if depth > 6:
        return {}
    if "$ref" in schema:
        name = schema["$ref"].split("/")[-1]
        return spec.get("components", {}).get("schemas", {}).get(name, {})
    for key in ("allOf", "anyOf", "oneOf"):
        if schema.get(key):
            return _resolve(schema[key][0], spec, depth + 1)
    return schema


_PATTERN_FIRST = re.compile(r"\^\(([^)]*)\)\$")


def _synth(schema: dict, spec: dict, depth: int = 0):  # noqa: C901 — شاخه‌بندی ذاتیِ ساخت بدنه از JSON Schema
    """بدنهٔ حداقلی ولی **معتبر**؛ همهٔ propertyها پر می‌شوند تا guard نقش صدا زده شود.

    چرا همه و نه فقط `required`: در Pydantic نسخهٔ این پروژه، برخی مدل‌ها در OpenAPI
    فهرست `required` ندارند ولی در عمل ۴۲۲ می‌دهند (یافتهٔ اجرای اول: ۱۷ سلول «نه»
    با ۴۲۲ به‌جای ۴۰۳). پرکردن همهٔ فیلدها این ابهام را دور می‌زند.
    """
    schema = _resolve(schema, spec, depth)
    if schema.get("enum"):
        return schema["enum"][0]
    kind = schema.get("type")
    if kind == "object" or "properties" in schema:
        out = {}
        for name, prop in (schema.get("properties") or {}).items():
            out[name] = _synth(prop, spec, depth + 1)
        return out
    if kind == "array":
        return []
    if kind in ("integer", "number"):
        minimum = schema.get("minimum")
        if isinstance(minimum, (int, float)) and minimum > 1:
            return int(minimum)
        return 1
    if kind == "boolean":
        return False
    if kind == "string":
        pattern = schema.get("pattern") or ""
        match = _PATTERN_FIRST.match(pattern)
        if match:
            return match.group(1).split("|")[0]
        fmt = schema.get("format")
        if fmt == "date":
            return "2026-01-01"
        if fmt == "date-time":
            return "2026-01-01T00:00:00Z"
        if fmt == "email":
            return "a@b.co"
        max_length = schema.get("maxLength")
        min_length = schema.get("minLength") or 3
        return "x" * min(min_length, max_length or min_length)
    if schema.get("anyOf"):
        return _synth(schema["anyOf"][0], spec, depth + 1)
    return {}


def _valid_body(sec_client, method: str, path: str) -> dict | None:
    """بدنهٔ حداقلیِ معتبر از OpenAPI؛ None اگر operation بدنه ندارد."""
    key = f"{method} {path}"
    if key in _BODY_CACHE:
        return _BODY_CACHE[key]
    spec = _spec(sec_client)
    operation = spec.get("paths", {}).get(path, {}).get(method.lower(), {})
    schema = (
        operation.get("requestBody", {})
        .get("content", {})
        .get("application/json", {})
        .get("schema")
    )
    body = _synth(schema, spec) if schema else None
    _BODY_CACHE[key] = body
    return body


def _kwargs(method: str, body=None) -> dict:
    if method not in ("POST", "PATCH", "PUT"):
        return {}
    return {"json": body if body is not None else {}}


def test_matrix_covers_every_operation_of_the_artifact():
    """گیت نباید بی‌صدا کوچک شود — اندازه از artifact می‌آید، نه از عدد دستی.

    دور ۲۴: عددهای ۱۶۳/۹۷۸/۲۵۴/۲۴ دستی بودند و با سه مسیر پوش (G41) کهنه شدند.
    حالا سه چیز سنجیده می‌شود که خودکار می‌شکنند و به حافظه وابسته نیستند:
    تازگی artifact نسبت به اپ زنده، پوشش کامل سلول‌ها، و تفکیک sweep/auth-state.
    """
    from app.main import create_app

    operations = _operations()
    live: set[tuple[str, str]] = set()
    for path, item in create_app().openapi()["paths"].items():
        for method in item:
            if method in ("get", "post", "put", "patch", "delete"):
                live.add((method.upper(), path))
    artifact = {(op["method"], op["path"]) for op in operations}
    assert artifact == live, (
        f"artifact با اپ نمی‌خواند (artifact {len(artifact)} ≠ live {len(live)}) — "
        "scripts/export_routes.py را اجرا کنید"
    )
    assert len(_CELLS) == len(operations) * len(ROLES)
    sweep = [c for c in _CELLS if f"{c[0]} {c[1]}" not in AUTH_STATE_OPS]
    auth_state = [c for c in _CELLS if f"{c[0]} {c[1]}" in AUTH_STATE_OPS]
    assert len(auth_state) == len(AUTH_STATE_OPS) * len(ROLES)
    assert len(sweep) + len(auth_state) == len(_CELLS)
    # سلول «نه» باید وجود داشته باشد؛ صفر یعنی ماتریس بی‌معنا باز شده است.
    denied = sum(1 for *_rest, expect in _CELLS if expect == "deny")
    assert denied, "هیچ سلول «نه» در ماتریس نیست"
    # هر ردیف ratchet باید در واقع سلول «مجاز» باشد.
    allowed_keys = {f"{m} {p} {r}" for m, p, r, e in _CELLS if e == "allow"}
    stray = sorted(set(ALLOWED_403_RATCHET) - allowed_keys)
    assert not stray, f"ratchet روی سلولی که «مجاز» نیست: {stray}"


@pytest.mark.parametrize(
    ("method", "path", "role", "expect"),
    [cell for cell in _CELLS if cell[3] == "deny" and f"{cell[0]} {cell[1]}" not in AUTH_STATE_OPS],
    ids=lambda value: re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-"),
)
def test_denied_cell_gets_403(sec_client, role_headers, method, path, role, expect):
    """policy می‌گوید «نه» ⇒ درخواست واقعی باید ۴۰۱/۴۰۳ بگیرد، نه ۲۰۰."""
    body = _valid_body(sec_client, method, path)
    response = sec_client.request(
        method, _url(path), headers=role_headers[role], **_kwargs(method, body)
    )
    assert response.status_code in (401, 403), (
        f"{method} {path} با نقش {role}: policy می‌گوید نه، HTTP داد {response.status_code}"
        f" — {response.text[:200]}"
    )


@pytest.mark.parametrize(
    ("method", "path", "role", "expect"),
    [
        cell
        for cell in _CELLS
        if cell[3] == "allow" and f"{cell[0]} {cell[1]}" not in AUTH_STATE_OPS
    ],
    ids=lambda value: re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-"),
)
def test_allowed_cell_is_not_authentication_error(
    sec_client, role_headers, method, path, role, expect
):
    """policy می‌گوید «بله» ⇒ نه ۴۰۱؛ ۴۰۳ فقط با دلیلِ ratchet‌شده."""
    response = sec_client.request(method, _url(path), headers=role_headers[role], **_kwargs(method))
    cell_key = f"{method} {path} {role}"
    assert response.status_code != 401, (
        f"{method} {path} با نقش {role}: توکن معتبر رد شد (۴۰۱) — {response.text[:200]}"
    )
    if response.status_code != 403:
        # ۵xx یعنی crash؛ «۲۰۰ نبودن» مجوز نیست.
        assert response.status_code in ALLOWED_STATUS, (
            f"{method} {path} با نقش {role}: policy مجاز می‌داند ولی HTTP داد "
            f"{response.status_code} (مجاز: {sorted(ALLOWED_STATUS)}) — {response.text[:200]}"
        )
    if response.status_code == 403:
        assert cell_key in ALLOWED_403_RATCHET, (
            f"{method} {path} با نقش {role}: policy مجاز می‌داند ولی HTTP ۴۰۳ داد "
            f"({response.text[:150]}) — اگر مالکیت/وضعیت منبع است، با دلیل در "
            "ALLOWED_403_RATCHET ثبت کن؛ اگر نه، این باگ کد است."
        )


# ── سلول‌های auth-state (آخرین تست‌ها؛ نشست را باطل می‌کنند) ──────────────────


def _auth_state_cells() -> list[tuple[str, str, str, str]]:
    return [c for c in _CELLS if f"{c[0]} {c[1]}" in AUTH_STATE_OPS]


@pytest.mark.parametrize(
    ("method", "path", "role", "expect"),
    _auth_state_cells(),
    ids=lambda value: re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-"),
)
def test_auth_state_cell(sec_client, role_headers, method, path, role, expect):
    """logout/logout-all/revoke/refresh: نقش مجاز نباید ۴۰۳ بگیرد.

    برای مسیرهای باطل‌کننده، پس از فراخوانی همان نقش باید ۴۰۱ بگیرد — یعنی
    ابطال واقعی است، نه فقط ۲۰۰. (این تست‌ها آخر اجرا می‌شوند.)
    """
    key = f"{method} {path}"
    url = _url(path)
    response = sec_client.request(method, url, headers=role_headers[role], json={})
    assert response.status_code != 403, (
        f"{key} با نقش {role}: policy مجاز می‌داند ولی ۴۰۳ داد — {response.text[:150]}"
    )
    if key in SESSION_REVOKING_OPS and response.status_code in (200, 204):
        probe = sec_client.get("/api/v1/auth/sessions", headers=role_headers[role])
        assert probe.status_code == 401, (
            f"{key} با نقش {role}: نشست باطل نشد (probe={probe.status_code})"
        )
