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


def test_all_eight_claims_are_covered():
    """هیچ ادعای INV بی‌بررسی نمی‌ماند و هیچ بررسیِ زائد/حذف‌شده‌ای در سکوت رد نمی‌شود."""
    assert sorted(INV.CHECKS) == [f"INV-0{i}" for i in range(1, 9)]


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
