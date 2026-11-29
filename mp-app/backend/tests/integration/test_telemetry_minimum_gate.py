"""G38 `TELEMETRY_MINIMUM` — PRIV-02: حداقل‌سازی، نه «بی‌نهایت داده».

# چرا این گیت

PRIV-02 سه ممنوعیت دارد: عکس پیشرفت بدن جمع نشود، فیش خصوصی بماند، و اطلاعات
health/finance/identity وارد log/metrics/analytics نشود. `privacyNoSecretLoggingGate`
استودیو فقط `console.*` را می‌سنجد؛ سمت سرور هیچ چیزی این سه را قفل نمی‌کرد.

# چه چیزی را می‌سنجد

۱. هیچ ستون/مسیر «عکس بدن/پیشرفت» در مدل‌ها و API نیست (فقط رسید پرداخت و قالب چهره).
۲. نام برچسب‌های متریک از فهرست بسته بیرون نمی‌زند (بدون `phone`/`member_id`/`amount`).
۳. هیچ لاگی کلیدهای حساس را interpolate نمی‌کند (`phone=`, `national_id=`, `amount_rial=`).
۴. بدنهٔ `/metrics` هیچ شمارهٔ موبایل یا ایمیل ندارد (خروجی زنده، نه ادعا).

# چه چیزی اثبات نمی‌شود

سیاست نگه‌داری و دسترسی انسان به logها ⇒ `OWNER_DECISION` (ثبت‌شده) و
`DEVICE_REQUIRED` برای دسترسی اپراتور به مقصد log.
"""

from __future__ import annotations

import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
BACKEND = REPO / "mp-app" / "backend"

# برچسب‌های مجاز متریک — هر برچسب تازه باید صریحاً اینجا اضافه شود.
ALLOWED_METRIC_LABELS = {
    "method",
    "route",
    "status",
    "result",
    "type",
    "path",
    "kind",
    "topic",
    "worker_key",
}
PII_LABEL = re.compile(r"phone|email|name|member|user|amount|national|passport|address|birth")


def _source_files() -> list[Path]:
    paths = [*list((BACKEND / "modules").rglob("*.py")), *list((BACKEND / "app").rglob("*.py"))]
    return [path for path in paths if "tests" not in path.parts]


def _model_blocks() -> list[tuple[str, str]]:
    """(نام کلاس، متن بلوک) از ماژول مدل‌ها — برای نسبت‌دادن ستون به موجودیت."""
    blocks: list[tuple[str, str]] = []
    for path in (BACKEND / "db").rglob("*.py"):
        text = path.read_text(encoding="utf-8")
        current, buffer = "", []
        for line in text.splitlines():
            if line.startswith("class "):
                if current:
                    blocks.append((current, "\n".join(buffer)))
                current, buffer = line.split()[1].split("(")[0], [line]
            else:
                buffer.append(line)
        if current:
            blocks.append((current, "\n".join(buffer)))
    return blocks


MEMBER_SCOPE = re.compile(r"member|assessment|progress|body|health|injur", re.IGNORECASE)


def test_no_body_progress_image_is_collected():
    """عکس مجاز است فقط به‌عنوان URL کاتالوگ/گالری، و هرگز روی دادهٔ سلامتِ عضو."""
    offenders: list[str] = []
    for name, block in _model_blocks():
        for match in re.finditer(
            r"^\s*(\w*(?:photo|image|picture)\w*)\s*[:=]", block, re.MULTILINE
        ):
            column = match.group(1).lower()
            blob = re.search(
                r"LargeBinary|BLOB", block[max(0, match.start() - 200) : match.end() + 200]
            )
            if blob:
                offenders.append(f"{name}.{column}: تصویر به‌صورت blob")
            elif not column.endswith(("_url", "_refs")):
                offenders.append(f"{name}.{column}: ستون تصویر (نه URL/ارجاع)")
            elif MEMBER_SCOPE.search(name):
                offenders.append(f"{name}.{column}: تصویر روی دادهٔ سلامت عضو")
    assert offenders == [], offenders


def test_metric_label_names_stay_bounded():
    violations: list[str] = []
    for path in _source_files():
        text = path.read_text(encoding="utf-8")
        for call in re.finditer(r"metrics\.(?:inc|observe|set_gauge)\(([^)]*)\)", text, re.DOTALL):
            args = call.group(1)
            for label in re.findall(r"(\w+)\s*=", args):
                if label in {"name", "value", "self", "labels"}:
                    continue
                if label not in ALLOWED_METRIC_LABELS:
                    violations.append(f"{path.relative_to(BACKEND)}: label `{label}`")
                elif PII_LABEL.search(label):  # pragma: no cover - نگهبان مضاعف
                    violations.append(f"{path.relative_to(BACKEND)}: PII label `{label}`")
    assert violations == [], violations


def test_logs_never_interpolate_identity_or_finance_fields():
    patterns = [
        r"phone\s*=",
        r"national_id\s*=",
        r"amount_rial\s*=",
        r"password\s*=",
        r"secret\s*=",
        r"card_number\s*=",
        r"full_name\s*=",
    ]
    offenders: list[str] = []
    for path in _source_files():
        text = path.read_text(encoding="utf-8")
        for line_no, line in enumerate(text.splitlines(), start=1):
            if not re.search(r"\b(log|logger)\.\w+\(", line):
                continue
            for pattern in patterns:
                if re.search(pattern, line):
                    offenders.append(f"{path.relative_to(BACKEND)}:{line_no}: {pattern}")
    assert offenders == [], offenders


def test_metrics_body_has_no_contact_details(client):
    from ._metrics import METRICS_AUTH

    text = client.get("/api/v1/metrics", headers=METRICS_AUTH).text
    assert not re.search(r"\b09\d{9}\b", text), "شمارهٔ موبایل در /metrics"
    assert not re.search(r"[\w.+-]+@[\w-]+\.[\w.]+", text), "ایمیل در /metrics"
    # برچسب‌ها با `=` سنجیده می‌شوند: نام مسیر `/auth/phone-change` داده نیست، برچسب
    # `phone="…"` داده است — تفکیک این دو همان دقتی است که تست را معتبر می‌کند.
    for label in ("phone", "member_id", "amount_rial", "national_id", "email"):
        assert not re.search(rf"[{{,]\s*{label}=", text), f"برچسب حساس در /metrics: {label}"
