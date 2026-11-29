"""STAFF-01(ب) — گیتِ *اجراییِ* نقش/مالکیت روی همان ماتریس SEC-01.

# چرا این فایل وجود دارد

ماتریس SEC-01 (`evidence/2026-11-27/SEC-01/rbac-matrix.txt`, ۹۷۸ ردیف) و
artifact `api/routes.json` (۱۶۳ operation) **یک** ماتریس‌اند: هر ردیف جدول از
همان `access_matrix(app)` می‌آید که `test_routes_access_matrix.py` و
`test_routes_artifact.py` تازگی‌اش را نسبت به کد تضمین می‌کنند. پس ماتریس
SEC-01 «جدولِ ایستا» نیست و **قابل تبدیل** است؛ ماتریس دومی ساخته نمی‌شود.

اما آن تست‌ها فقط *اعلام* سیاست را می‌سنجند: می‌گویند `enforce("member",
…, "GET")` چه جوابی می‌دهد، نه این‌که درخواست واقعی چه کدی برمی‌گرداند.
یعنی می‌شد قاعده‌ای در policy باز شود و هیچ درخواستی آزموده نشود. این فایل
همان شکاف را می‌بندد:

1. **انتخابِ ثابت از artifact** — فهرست مسیرهای staff از `api/routes.json`
   می‌آید، نه از policy زنده؛ پس باز‌کردنِ یک مسیر staff به روی member
   فهرست را «کوچک» نمی‌کند، بلکه موجی از ۴۰۳های شکست‌خورده می‌سازد.
2. **۴۰۳ واقعی برای نقش غیرمجاز** — برای هر مسیر staff (GET، نه member،
   نه عمومی) با توکن `member` یک درخواست HTTP واقعی می‌شود و کد باید ۴۰۳
   باشد؛ ۲۰۰/۲۰۴ یعنی نشت.
3. **هم‌خوانی انتخاب با اپ زنده** — مجموعهٔ مسیرهای staff در اپ زنده باید با
   artifact یکی باشد؛ یک staff route تازه در router بدون قاعدهٔ نقش این‌جا
   (و در `test_routes_access_matrix.py`) قرمز می‌شود.

# این فایل چه چیزی را اثبات نمی‌کند

- کنترل مالکیت *سطری/داده‌ای* (member فقط ردیف خودش) داخل service است؛ این
  گیت سطح route/policy را می‌سنجد.
- مسیرهای عمومی: مجازبودنشان با `scripts/route_guard_gate.py` (فهرست
  PUBLIC با دلیل) سنجیده می‌شود، نه این‌جا.
"""

from __future__ import annotations

import importlib.util
import json
import re
from pathlib import Path

import pytest

_BACKEND = Path(__file__).resolve().parents[2]
_ARTIFACT = _BACKEND / "api" / "routes.json"
_SCRIPT = _BACKEND / "scripts" / "export_routes.py"

# اعتبارنامهٔ ماشین (بدون نقش انسانی) — هر ورودی دلیل دارد و فهرست بسته است.
MACHINE_TOKEN_ONLY: dict[str, str] = {
    "GET /api/v1/metrics": "metrics_token؛ نقش انسانی ندارد — پوشش: test_wp13_metrics_auth.py",
}


def _live_matrix() -> dict[tuple[str, str], dict]:
    spec = importlib.util.spec_from_file_location("export_routes", _SCRIPT)
    assert spec and spec.loader
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    from app.main import create_app

    return module.access_matrix(create_app())


def _is_staff(access: dict) -> bool:
    return (
        access["anonymous"] == "never" and bool(access["roles"]) and "member" not in access["roles"]
    )


def _artifact_operations() -> list[dict]:
    return json.loads(_ARTIFACT.read_text(encoding="utf-8"))["operations"]


SWEPT_METHODS = ("GET", "POST", "PATCH", "PUT", "DELETE")


def _artifact_staff_cases() -> list[tuple[str, str]]:
    """فهرست ثابت (snapshot) مسیرهای staff-only — از artifact، نه policy زنده.

    چرا از artifact: اگر کسی قاعده‌ای را به نفع member باز کند، این فهرست
    «کوچک» نمی‌شود؛ همان مسیر صدا زده می‌شود و ۲۰۰/۲۰۴ می‌گیرد ⇒ قرمز.
    """
    return sorted(
        (op["method"], op["path"])
        for op in _artifact_operations()
        if op["method"] in SWEPT_METHODS and _is_staff(op)
    )


_STAFF_CASES = _artifact_staff_cases()


def test_selection_is_not_empty():
    """گیت نباید بی‌صدا خالی شود؛ خالی‌بودن یعنی تست هیچ‌چیز را نمی‌سنجد."""
    counts = {
        method: sum(1 for m, _path in _STAFF_CASES if m == method) for method in SWEPT_METHODS
    }
    # حدِ پایین هر متد: اگر کسی الگوی انتخاب را بی‌صدا بشکند، گیت نباید «سبک» شود.
    floors = {"GET": 20, "POST": 20, "PATCH": 1, "PUT": 1, "DELETE": 1}
    thin = {m: counts[m] for m, floor in floors.items() if counts[m] < floor}
    assert not thin, f"مسیرهای staff کمتر از حدِ پایین در artifact: {thin} (همه: {counts})"


def test_live_selection_matches_artifact(matrix_cache):
    """مجموعهٔ staff در اپ زنده == artifact (route تازهٔ بدون قاعدهٔ نقش ⇒ قرمز)."""
    live = sorted(
        (method, path)
        for (method, path), access in matrix_cache.items()
        if method in SWEPT_METHODS and _is_staff(access)
    )
    assert live == _STAFF_CASES, (
        "مسیرهای staff بین اپ زنده و artifact نمی‌خوانند: "
        f"اضافه(زنده)={sorted(set(live) - set(_STAFF_CASES))} "
        f"کم(زنده)={sorted(set(_STAFF_CASES) - set(live))}"
    )


def test_every_token_only_operation_has_a_role(matrix_cache):
    """مسیر تازهٔ staff بدون قاعدهٔ نقش ⇒ قرمز (همان الگوی staffRouteMap)."""
    missing = sorted(
        f"{method} {path}"
        for (method, path), access in matrix_cache.items()
        if access["anonymous"] == "never"
        and not access["roles"]
        and f"{method} {path}" not in MACHINE_TOKEN_ONLY
    )
    assert not missing, (
        "این operationها توکن لازم دارند ولی هیچ نقشی از policy عبور نمی‌کند "
        f"(قاعدهٔ نقش در security/rbac.py نیست): {missing}"
    )


def test_machine_token_exemptions_are_exactly_the_documented_set(matrix_cache):
    """استثنای «بدون نقش» کور نیست: هرگز بیش از فهرست مستند بالا نیست."""
    roleless = {
        f"{method} {path}"
        for (method, path), access in matrix_cache.items()
        if access["anonymous"] == "never" and not access["roles"]
    }
    assert roleless == set(MACHINE_TOKEN_ONLY), (
        "بی‌نقش‌ها با فهرست مستند نمی‌خوانند: "
        f"اضافه={sorted(roleless - set(MACHINE_TOKEN_ONLY))} "
        f"کم={sorted(set(MACHINE_TOKEN_ONLY) - roleless)}"
    )


@pytest.fixture(scope="module")
def matrix_cache() -> dict[tuple[str, str], dict]:
    return _live_matrix()


@pytest.mark.parametrize(
    ("method", "path"),
    _STAFF_CASES,
    ids=lambda value: re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-"),
)
def test_member_gets_403_on_staff_route(client, auth, method, path):
    """نقش غیرمجاز روی مسیر staff باید ۴۰۳ بگیرد — نه ۲۰۰، نه ۵۰۰، نه ۴۲۲."""
    url = re.sub(r"\{[^}]+\}", "1", path)
    # برای متدهای نوشتنی بدنهٔ خالی: guard پیش از اعتبارسنجی بدنه اجرا می‌شود.
    kwargs = {"json": {}} if method in ("POST", "PATCH", "PUT") else {}
    response = client.request(method, url, headers=auth("member"), **kwargs)
    assert response.status_code == 403, (
        f"{method} {path} با نقش member باید ۴۰۳ بدهد، داد {response.status_code}: "
        f"{response.text[:200]}"
    )
