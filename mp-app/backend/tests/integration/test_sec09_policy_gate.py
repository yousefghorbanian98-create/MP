"""G14 — `SEC09_POLICY_DENIED`: لایهٔ **سیاست** برای همهٔ سلول‌های artifact، بدون HTTP.

# چرا این گیت

`SEC-09` (`test_sec09_role_matrix_gate.py`) هر سلول را با یک درخواست واقعی می‌سنجد؛ اگر
یک سلول «نه» ۴۰۳ می‌گیرد، دلیلش می‌تواند **سیاست** باشد یا **سرویس** یا هر دو.
پس هنگام جهش (mutation) روی سیاست، گیت قرمز نمی‌شود چون لایهٔ دوم هنوز می‌بندد —
این را در دور ۱۰ با M28 دیدم و صادقانه ثبت کردم. این فایل همان لایه را مستقیم
می‌سنجد: `rbac.enforce(role, path, method)` بدون FastAPI، بدون توکن، بدون DB.

| بررسی | انتظار |
|---|---|
| سلول artifact «بله» | `enforce(...)` باید True باشد |
| سلول artifact «نه» | `enforce(...)` باید False باشد |
| ردیف `DENIES` | باید نقش را روی **همان** مسیر رد کند و با artifact هم‌خوان باشد |

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sec09_policy_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- ترتیب اجرای guard نسبت به validation (۴۲۲ پیش از ۴۰۳) — آن در `SEC-09` است.
- مرزهای مالکیت/ABAC و محتوای پاسخ — G15.

شمارش از خودِ artifact می‌آید (`operations × ۶ نقش`) — عدد دستی ممنوع. دور ۲۴ سه
مسیر پوش اضافه شد و معلوم شد عددهای ۱۶۳/۹۷۸/۲۴۸ دستی بودند: همان کلاس باگی که
مالک نام‌گذاری کرد. حالا کاردینالیتی و «سلول‌های نه» از داده محاسبه می‌شوند.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

from security import rbac
from tests.integration.test_sec09_role_matrix_gate import ALLOWED_STATUS

_BACKEND = Path(__file__).resolve().parents[2]
_ARTIFACT = _BACKEND / "api" / "routes.json"

ROLES: tuple[str, ...] = ("member", "coach", "reception", "manager", "admin", "super_admin")
MACHINE_TOKEN_ONLY = {"GET /api/v1/metrics"}

# کدهای مجاز برای سلول «بله» — تعریف قفل‌شدهٔ دور ۱۱. اگر کسی بی‌دلیل ۵۰۲ را
# مجاز کند، این گیت قرمز می‌شود.
EXPECTED_ALLOWED_STATUS = frozenset({200, 201, 204, 400, 404, 409, 422})

# سلول‌هایی که artifact «بله» می‌داند ولی سیاست باید صریحاً رد کند:
# `GET /members/me/checkins` دادهٔ حضور شخصی است و مالک تصمیم گرفت فقط عضو
# ببیند؛ پنج نقش کارکنان پیش‌تر از راه wildcard `/members/*` رد می‌شدند ولی
# سرویس ۴۰۳ می‌داد (policy «بله» بود ⇒ باگ سیاست، نه تست). این ثابت رگرسیون آن
# اصلاح است: حذف هر ردیف از `DENIES` این تست را قرمز می‌کند.
MEMBER_ONLY_CHECKINS = "GET /api/v1/members/me/checkins"
MEMBER_ONLY_ROLES = ("coach", "reception", "manager", "admin", "super_admin")

# مسیرهای artifact با `{param}` نوشته می‌شوند؛ `enforce` بخش عددی را به `:id`
# نرمال می‌کند، پس برای سنجش همان چیزی را می‌دهیم که در عمل می‌رسد.
_PARAM = re.compile(r"\{[^}]+\}")


def _operations() -> list[dict]:
    return json.loads(_ARTIFACT.read_text(encoding="utf-8"))["operations"]


def _runtime_path(path: str) -> str:
    return _PARAM.sub("1", path)


def _expected(op: dict, role: str) -> bool:
    """انتظار artifact: آیا نقش مجاز است؟ (مسیرهای عمومی جدا سنجیده می‌شوند.)"""
    if op["anonymous"] != "never":
        return True
    if f"{op['method']} {op['path']}" in MACHINE_TOKEN_ONLY:
        return False
    return role in op["roles"]


def _role_cells() -> list[tuple[dict, str]]:
    return [(op, role) for op in _operations() for role in ROLES]


_CELLS = _role_cells()


def test_artifact_and_matrix_cardinality():
    """سلول‌ها = operation‌های artifact × ۶ نقش؛ کاردینالیتی از منبع، نه از حافظه.

    دور ۲۴: عددهای دستی (۱۶۳/۹۷۸/۲۴۸) با سه مسیر تازه کهنه شدند. حالا خودِ
    artifact منبع است و تست فقط ناسازگاری ساختاری را می‌گیرد (operation تکراری،
    تعداد نقش‌ها، و هم‌خوانی اندازهٔ ماتریس با حاصل‌ضرب).
    """
    ops = _operations()
    keys = [(op["method"], op["path"]) for op in ops]
    assert len(keys) == len(set(keys)), "operation تکراری در artifact"
    assert len(ROLES) == 6, "ماتریس SEC-09 شش نقش دارد"
    assert len(_CELLS) == len(ops) * len(ROLES), f"سلول: {len(_CELLS)} ≠ {len(ops)}×{len(ROLES)}"


def test_allowed_status_definition_is_pinned():
    """تعریف `ALLOWED_STATUS` قفل است: نه ۵xx، نه ۴۰۱؛ و همان مجموعهٔ توافق‌شده."""
    assert ALLOWED_STATUS == EXPECTED_ALLOWED_STATUS, (
        f"ALLOWED_STATUS عوض شده: {sorted(ALLOWED_STATUS)}"
    )
    assert not any(status >= 500 for status in ALLOWED_STATUS), "۵xx هرگز «مجاز» نیست"
    assert 401 not in ALLOWED_STATUS and 403 not in ALLOWED_STATUS, (
        "۴۰۱/۴۰۳ از مسیر ratchet می‌آیند، نه از فهرست «مجاز»"
    )


def test_policy_matches_artifact_for_every_cell():
    """سیاست و artifact برای هر ۹۷۸ سلول باید یکسان تصمیم بگیرند."""
    rbac.enforce_cache_clear()
    mismatches: list[str] = []
    for op, role in _CELLS:
        key = f"{op['method']} {op['path']}"
        if key in MACHINE_TOKEN_ONLY:
            continue
        if op["anonymous"] != "never":
            # مسیر عمومی: سیاست نقش‌محور لازم نیست؛ رد شدنش نشت نیست.
            continue
        want = _expected(op, role)
        got = rbac.enforce(role, _runtime_path(op["path"]), op["method"])
        if got != want:
            mismatches.append(
                f"{key} [{role}] artifact={'allow' if want else 'deny'} "
                f"policy={'allow' if got else 'deny'}"
            )
    assert not mismatches, f"{len(mismatches)} سلول سیاست با artifact نمی‌خواند:\n  " + "\n  ".join(
        mismatches[:40]
    )


def test_denied_cells_are_denied_by_policy():
    """هر سلول «نه» در لایهٔ سیاست هم رد می‌شود، و هیچ مسیر محافظت‌شده‌ای بی‌نقش نیست."""
    denied = [
        (op, role)
        for op, role in _CELLS
        if op["anonymous"] == "never"
        and f"{op['method']} {op['path']}" not in MACHINE_TOKEN_ONLY
        and not _expected(op, role)
    ]
    # عدد از artifact محاسبه می‌شود؛ ادعای «۲۴۸» دستی بود و با اولین مسیر تازه شکست.
    assert denied, "هیچ سلول «نه» نیست — artifact مشکوک است"
    # و برعکسش: هیچ operation محافظت‌شده‌ای نیست که هیچ نقشی مجاز نداشته باشد
    # (مسیر مرده = کسی نمی‌تواند از آن استفاده کند، یا گیت اشتباه بسته است).
    roleless = [
        op
        for op in _operations()
        if op["anonymous"] == "never"
        and not op["roles"]
        and f"{op['method']} {op['path']}" not in MACHINE_TOKEN_ONLY
    ]
    assert not roleless, f"مسیر محافظت‌شدهٔ بدون نقش مجاز: {roleless[:3]}"
    for op, role in denied:
        assert not rbac.enforce(role, _runtime_path(op["path"]), op["method"]), (
            f"{op['method']} {op['path']} با نقش {role}: سیاست مجاز می‌داند، artifact نه"
        )


def test_member_only_checkins_is_denied_for_every_staff_role():
    """رگرسیون دور ۱۰: پنج نقش کارکنان روی `/members/me/checkins` باید رد شوند.

    حذف هر ردیف از `DENIES` ⇒ این تست قرمز می‌شود (گیت لایهٔ نزدیک‌تر).
    """
    path = MEMBER_ONLY_CHECKINS.split(" ")[1]
    for role in MEMBER_ONLY_ROLES:
        assert not rbac.enforce(role, path, "GET"), (
            f"سیاست به {role} اجازهٔ {MEMBER_ONLY_CHECKINS} می‌دهد — دادهٔ حضور شخصی"
        )
        row = (role, "/api/v1/members/me/checkins", "*")
        assert row in rbac.DENIES, f"ردیف DENY گم شد: {row}"
    assert rbac.enforce("member", path, "GET"), "عضو باید همچنان حضور خودش را ببیند"


def test_every_deny_row_is_a_real_divergence():
    """هیچ ردیف `DENIES` نباید artifact را نقض کند (ردیفِ کهنه/اضافی = قرمز)."""
    ops = {(op["method"], op["path"]): op for op in _operations()}
    for deny_role, deny_obj, deny_act in rbac.DENIES:
        matching = [
            (method, path)
            for (method, path) in ops
            if (deny_act in ("*", method))
            and rbac.casbin.util.key_match2(_runtime_path(path), deny_obj)
        ]
        assert matching, f"ردیف DENY بی‌مسیر است: {deny_role} {deny_obj} {deny_act}"
        for method, path in matching:
            op = ops[(method, path)]
            assert deny_role not in op["roles"], (
                f"ردیف DENY {deny_role} {deny_obj} {deny_act} با artifact نمی‌خواند: "
                f"{method} {path} نقش {deny_role} را مجاز می‌داند — یا artifact کهنه است یا سیاست بیش‌ازحد بسته"
            )
