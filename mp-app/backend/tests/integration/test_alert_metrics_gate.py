"""G32 `ALERT_METRICS_EXPORTED` — OPS-10: هر rule روی متریکِ **موجود** سوار باشد.

# چرا این گیت

G29 می‌گفت هر alert `expr`/`for`/severity/runbook دارد — ولی یک rule با
`mp_jobs_pending` زیبا و بی معنا می‌تواند روی متریکی سوار باشد که هیچ‌کس صادر نمی‌کند:
همیشه «no data»، هیچ‌وقت شلیک، و هیچ تستی هم قرمز نمی‌شود. این گیت سه پرسش را
از هم جدا می‌کند:

| پرسش | چگونه |
|---|---|
| آیا این نام در کدِ بک‌اند تولید می‌شود؟ | اسکن منبع (بدون `tests/`) برای رشتهٔ `mp_…` |
| آیا metrics خارجی (node/probe) صریحاً مجاز و متعلق به exporter است؟ | `EXTERNAL_METRICS` با دلیل — نام ناشناس = قرمز |
| آیا این چهار عدد OPS-10 **واقعاً** در scrape زنده‌اند و معنای درست دارند؟ | `TestClient` + `/metrics` |

# آنچه این گیت اثبات نمی‌کند

این‌که Prometheus این scrape را می‌کشد، Alertmanager مسیر می‌کند و آدمی جواب می‌دهد:
با `mp_ready`/`mp_db_up`/`mp_jobs_*`/`mp_storage_bytes_total` و یک server پایش، جهش
به `DEVICE_REQUIRED` می‌رود. همچنین `mp_last_backup_timestamp_seconds` عمداً در
`EXTERNAL_METRICS` است: تولیدش کارِ job بکاپ (OPS-08) است، نه اپ.
"""

from __future__ import annotations

import re
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
BACKEND = REPO / "mp-app" / "backend"
ALERTS = REPO / "mp-app" / "infra" / "monitoring" / "alerts.yml"

# متریک‌هایی که اپ صادر نمی‌کند و نباید انتظار داشت؛ هرکدام صاحبِ صریح دارد.
EXTERNAL_METRICS: dict[str, str] = {
    "up": "Prometheus خودش؛ job=mp-backend/valkey",
    "node_filesystem_avail_bytes": "node_exporter — agent میزبان (OPS-10 receiver)",
    "node_filesystem_size_bytes": "node_exporter — agent میزبان",
    "probe_ssl_earliest_cert_expiry": "blackbox_exporter (TLS probe روی دامنه)",
    "mp_last_backup_timestamp_seconds": "textfile collector — job بکاپ خارج‌میزبان (OPS-08)",
}

# gaugeهایی که نباید با rate()/increase() روی‌شان حساب باز کرد (معنای شمارندهٔ یکنوا ندارند).
APP_GAUGES = {
    "mp_ready",
    "mp_db_up",
    "mp_jobs_pending",
    "mp_jobs_processed_total",
    "mp_storage_bytes_total",
}

# چهار عددی که این دور واقعی شدند (به‌علاوهٔ شمارندهٔ لایوِنس صف).
LIVE_METRICS = (
    "mp_ready",
    "mp_db_up",
    "mp_jobs_pending",
    "mp_jobs_processed_total",
    "mp_storage_bytes_total",
)


def _alert_exprs() -> list[str]:
    import yaml

    data = yaml.safe_load(ALERTS.read_text(encoding="utf-8"))
    return [
        str(rule.get("expr", ""))
        for group in data.get("groups", [])
        for rule in group.get("rules", [])
    ]


HISTOGRAM_SUFFIXES = ("_bucket", "_count", "_sum")


def _metric_names_in(text: str) -> set[str]:
    """نام متریک‌های PromQL از یک متن — رشته‌ها/برچسب‌ها، تابع‌ها و کلمات کلیدی حذف می‌شوند."""
    # مقدار برچسب‌ها (`job="mp-backend"`, `status=~"5.."`) شمارش نمی‌شوند.
    text = re.sub(r'"[^"]*"|\'[^\']*\'', " ", text)
    raw = set(re.findall(r"\b([a-zA-Z_:][a-zA-Z0-9_:]*)\b", text))
    keywords = {
        "and",
        "or",
        "unless",
        "by",
        "without",
        "on",
        "ignoring",
        "group_left",
        "group_right",
        "offset",
        "bool",
        "le",
        "job",
        "mountpoint",
        "status",
    }
    return {
        name
        for name in raw
        if name not in keywords
        and not name.startswith(("histogram_quantile", "sum", "rate", "clamp_min", "delta", "time"))
        and re.search(r"[a-z]", name)
    }


def _backend_source() -> str:
    chunks: list[str] = []
    for path in BACKEND.rglob("*.py"):
        if "tests" in path.parts or "var" in path.parts:
            continue
        chunks.append(path.read_text(encoding="utf-8", errors="ignore"))
    return "\n".join(chunks)


SOURCE = _backend_source()


def _emitted(name: str) -> bool:
    """آیا اپ این نام (یا ریشهٔ histogramش) را به‌عنوان رشتهٔ صریح تولید می‌کند؟"""
    candidates = [name]
    for suffix in HISTOGRAM_SUFFIXES:
        if name.endswith(suffix):
            candidates.append(name[: -len(suffix)])
    return any(f'"{candidate}"' in SOURCE or f"'{candidate}'" in SOURCE for candidate in candidates)


def test_every_alert_metric_is_emitted_or_explicitly_external():
    offenders: list[str] = []
    for expr in _alert_exprs():
        for name in _metric_names_in(expr):
            if name in EXTERNAL_METRICS:
                continue
            if _emitted(name):
                continue
            offenders.append(f"{name} ← {expr.strip().splitlines()[0][:60]}")
    assert offenders == [], "rule روی متریکی سوار است که هیچ‌کس تولیدش نمی‌کند:\n" + "\n".join(
        offenders
    )


def test_external_metrics_carry_a_reason_and_are_used():
    """allowlist نباید قبرستان شود: هر نامِ خارجی دلیل دارد و واقعاً در یک expr هست."""
    exprs = " ".join(_alert_exprs())
    for name, reason in EXTERNAL_METRICS.items():
        assert reason.strip(), f"{name}: دلیل خالی"
        assert name in exprs, f"{name} در هیچ expr نیست — از allowlist حذفش کنید"


@pytest.mark.parametrize("metric", LIVE_METRICS)
def test_ops10_metrics_appear_in_a_live_scrape(client, metric: str):
    from ._metrics import METRICS_AUTH

    text = client.get("/api/v1/metrics", headers=METRICS_AUTH).text
    matches = [row for row in text.splitlines() if row.startswith(f"{metric} ")]
    assert matches, f"{metric} در scrape نیست — alert روی آن همیشه no-data است"
    value = float(matches[0].split()[1])
    if metric in {"mp_ready", "mp_db_up"}:
        assert value in {0.0, 1.0}, f"{metric} باید ۰/۱ باشد، شد {value}"
    else:
        assert value >= 0, f"{metric} منفی است: {value}"


def test_ready_gauge_agrees_with_health_ready(client):
    """دو محاسبهٔ جدا = هشدار سبز و کاربر ۵۰۳ (یا برعکس)."""
    from ._metrics import METRICS_AUTH

    ready = client.get("/api/v1/health/ready")
    text = client.get("/api/v1/metrics", headers=METRICS_AUTH).text
    gauge = float(next(row for row in text.splitlines() if row.startswith("mp_ready ")).split()[1])
    assert gauge == (1.0 if ready.status_code == 200 else 0.0)


def test_jobs_gauges_track_the_real_queue(client):
    """صف خالی و صف پر باید عدد متفاوت بدهند — gauge ثابتِ صفر پذیرفته نیست."""
    from db.base import get_session_factory
    from modules.outbox.service import enqueue

    from ._metrics import METRICS_AUTH

    def pending() -> float:
        text = client.get("/api/v1/metrics", headers=METRICS_AUTH).text
        return float(
            next(row for row in text.splitlines() if row.startswith("mp_jobs_pending ")).split()[1]
        )

    before = pending()
    with get_session_factory()() as db:
        enqueue(db, topic="gate.metric", payload={"n": 1}, dedup_key="g32-queue", commit=True)
    assert pending() == before + 1


def test_gauge_metrics_are_not_used_with_rate_or_increase():
    """`rate()`/`increase()` روی gauge بی‌معناست (مثل باگ `rate(mp_storage_bytes_total)`)."""
    offenders: list[str] = []
    for expr in _alert_exprs():
        flat = " ".join(expr.split())
        for name in APP_GAUGES:
            if re.search(rf"\b(?:rate|increase)\({name}\b", flat):
                offenders.append(f"{name} داخل rate/increase: {flat[:70]}")
    assert offenders == [], offenders
