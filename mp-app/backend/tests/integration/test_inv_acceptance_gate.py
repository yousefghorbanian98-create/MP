"""G25 `INV_CROSSWALK_ACCEPTANCE` — بستهٔ B: پذیرش ادعاهای INV-01…08.

# چرا این گیت

`INV-02`/`INV-03` crosswalk تولید می‌کنند و `verify_crosswalk_digests.py` فقط می‌سنجد که
**digest منابع** با فایل‌ها می‌خواند. خودِ خروجی ساختاری هیچ گیتی نداشت: یک `status` دستی،
یک route حذف‌شده، یا endpointی که در `routes.json` نیست، بی‌سروصدا می‌گذشت. `INV-01/05/06/07/08`
هم فقط سند بودند.

این گیت همان ۸ ادعا را به یک اسکریپت مشترک (`scripts/verify_inv_crosswalks.py`) وصل می‌کند و
هر ادعا یک تست جدا دارد تا جهش هر کدام **فقط همان تست** را قرمز کند.

# چه چیزی اثبات نمی‌شود

- اینکه crosswalk «کامل» است: ۵۲ مسیر از ۱۴۱ مسیر در آن inventoried شده‌اند. INV-06 فقط
  ادعاهای موجود را می‌سنجد، نه پوشش کامل (آن کار بستهٔ D/E است).
- رفتار runtime: هیچ تست E2E یا device اجرا نمی‌شود (`DEVICE_REQUIRED`).
"""

from __future__ import annotations

import importlib.util
import re
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "verify_inv_crosswalks.py"


def _module():
    spec = importlib.util.spec_from_file_location("verify_inv_crosswalks", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


INV = _module()


@pytest.mark.parametrize("check", sorted(INV.CHECKS), ids=sorted(INV.CHECKS))
def test_inv_claim_holds(check):
    problems = INV.CHECKS[check]()
    assert problems == [], "\n".join(problems)


def test_all_claims_are_covered():
    """هیچ ادعای INV بی‌بررسی نمی‌ماند و هیچ بررسیِ زائد/حذف‌شده‌ای در سکوت رد نمی‌شود.

    دور ۲۱: INV-09 (ماتریس پذیرش operation‌ها) اضافه شد ⇒ ۹ ادعا.
    """
    assert sorted(INV.CHECKS) == [
        "INV-01",
        "INV-02",
        "INV-03",
        "INV-04",
        "INV-05",
        "INV-06",
        "INV-07",
        "INV-08",
        "INV-09",
    ]


def test_staff_payments_crosswalk_is_wired():
    """F10-20: وجود صفحهٔ پرداخت به‌تنهایی کافی نیست؛ دامنهٔ API هم باید ثبت شود."""
    data, problems = INV.load_json(INV.STAFF_CROSSWALK)
    assert not problems, problems
    assert data is not None
    row = next((item for item in data["rows"] if item["key"] == "payments"), None)
    assert row is not None
    assert row["status"] in ("PARTIAL_REVIEW", "CURRENT")
    assert row["files"] == ["mp-app/studio/src/pages/Payments.tsx"]
    assert set(row["roles"]) == {"super_admin", "admin", "manager", "reception"}
    assert "/api/v1/payments" in row["apis_used"]
    assert any(path.endswith("/verify") for path in row["apis_used"])


def test_crosswalk_parameters_do_not_claim_unrelated_static_routes():
    """A wildcard in a call cannot hide a different endpoint at another position."""
    spec = importlib.util.spec_from_file_location(
        "crosswalk_v2", REPO / "scripts" / "crosswalk_v2.py"
    )
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    assert module.path_match("/api/v1/payments/{payment_id}/verify", "/api/v1/payments/*/verify")
    assert module.path_match("/api/v1/payments/{payment_id}/verify", "/api/v1/payments/123/verify")
    assert not module.path_match(
        "/api/v1/payments/invoice/{member_id}", "/api/v1/payments/*/receipt"
    )
    assert not module.path_match(
        "/api/v1/payments/{payment_id}/gateway-return", "/api/v1/payments/ledger/*"
    )
    assert module.path_match("/api/v1/admin/audit", module.canon("/api/v1/admin/audit${q}"))


def test_script_is_wired_into_ci():
    """«یک تست محلی» کافی نیست: همین اسکریپت باید در CI هم اجرا شود."""
    ci = (REPO / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8")
    # grep ساده کافی نیست: یک بار نام گام تازه، خط run گام قبلی را بلعید و این تست
    # سبز ماند در حالی که گیت در CI هرگز اجرا نمی‌شد. پس «step سالم» assert می‌شود.
    assert re.search(
        r"- name: INV crosswalk acceptance gate[^\n]*\n\s+run: python3 scripts/verify_inv_crosswalks\.py\n",
        ci,
    ), "گام INV crosswalk acceptance در ci.yml سالم وصل نیست"


def test_script_is_self_describing():
    """قاعدهٔ خودِ گیت‌ها: هر بررسی باید چرایی داشته باشد، وگرنه نفر بعدی حذفش می‌کند."""
    doc = (SCRIPT.read_text(encoding="utf-8").split('"""')[1]) if SCRIPT.is_file() else ""
    for marker in ("INV-01", "INV-05", "INV-07", "INV-08"):
        assert marker in doc


def test_inv05_flags_a_server_field_zero_default():
    """اثبات معکوس‌شدن قاعده (تصحیح مالک): `?? 0` روی فیلد سرور باید قرمز شود.

    نسخهٔ اول INV-05 فقط کلیدهای پولی/امتیازی را می‌دید، پس
    `{data.readiness?.value ?? 0}` سبز رد می‌شد. این تست همان نمونه را واقعاً
    روی دیسک می‌سازد، اجرا می‌کند و پاک می‌کند تا قاعده بی‌سروصدا برنگردد.
    """
    probe = REPO / "mp-app" / "studio" / "src" / "components" / "ZzServerFieldProbe.tsx"
    probe.write_text(
        "export function ZzServerFieldProbe({ data }: { data?: { readiness?: { value?: number } } }) {\n"
        "  return <span>{data.readiness?.value ?? 0}</span>;\n"
        "}\n",
        encoding="utf-8",
    )
    try:
        problems = INV.check_inv05()
        assert any("ZzServerFieldProbe.tsx" in line for line in problems), problems
        assert any("ALLOWED_ZERO_DEFAULTS" in line for line in problems), problems
    finally:
        probe.unlink()


def test_inv05_allowlist_entries_carry_a_reason():
    """allowlist بدون دلیل = تسلیم بی‌صدا؛ هر مدخل باید جملهٔ دلیل داشته باشد."""
    for key, reason in INV.ALLOWED_ZERO_DEFAULTS.items():
        path, snippet = key
        assert (REPO / path).is_file(), f"{path} وجود ندارد"
        assert "?? 0" in snippet, snippet
        assert len(reason.strip()) >= 20, f"دلیل «{reason}» کوتاه است"
        source = (REPO / path).read_text(encoding="utf-8")
        assert snippet in " ".join(source.split()) or snippet in source, (
            f"قطعه‌کد allowlist در {path} پیدا نشد: {snippet}"
        )
