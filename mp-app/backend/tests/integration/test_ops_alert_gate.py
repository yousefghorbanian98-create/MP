"""G29 `OPS_ALERT_COVERAGE` — OPS-10: هر سیگنال لازم هشدار *و* runbook دارد.

# چرا این گیت

`alerts.yml` تا این دور چهار هشدار داشت (SLO گیت ورود، بک‌اند، 5xx، Valkey). OPS-10 صریح
می‌گوید readiness، DB/storage، **backup age**، **disk**، worker/queue و **TLS expiry** هم باید
پایش شوند و «Prometheus rules به‌تنهایی notification نیست»: هر هشدار باید expr + for +
severity + runbook داشته باشد، وگرنه سه شب کسی نمی‌داند چه کند.

# چه چیزی قفل می‌شود

۱. هر سیگنال لازم `REQUIRED_SIGNALS` دست‌کم یک alert دارد (با نامی که به همان سیگنال اشاره کند).
۲. هر alert: `expr` غیرخالی، `for` معتبر، `labels.severity ∈ {page,warn,info}`.
۳. هر alert `annotations.runbook` دارد و **فایل runbook موجود است** (لینک مرده = هشدار مرده).
۴. هیچ alert تکراری و هیچ `expr` خالی؛ و `prometheus.yml` همان فایل rule را بار می‌کند
   (rule در فایل درست، اما load نشده = هشدار ناموجود).

# چه چیزی اثبات نمی‌شود

این‌که هشدار واقعاً به receiver برسد (`DEVICE_REQUIRED` — OPS-10: دریافت در مقصد مستقل).
"""

from __future__ import annotations

from pathlib import Path

import pytest
import yaml

REPO = Path(__file__).resolve().parents[4]
ALERTS = REPO / "mp-app" / "infra" / "monitoring" / "alerts.yml"
PROMETHEUS = REPO / "mp-app" / "infra" / "monitoring" / "prometheus.yml"

# سیگنال → نشانه‌های نامی که در نام alert باید باشد
REQUIRED_SIGNALS: dict[str, tuple[str, ...]] = {
    "readiness": ("Ready", "Readiness"),
    "backend": ("Backend",),
    "database": ("Database", "DB"),
    "storage": ("Storage",),
    "backup_age": ("Backup",),
    "disk": ("Disk",),
    "worker_queue": ("Queue", "Worker", "Job"),
    "tls_expiry": ("TLS", "Cert"),
}

SEVERITIES = {"page", "warn", "info"}


def _rules() -> list[dict]:
    data = yaml.safe_load(ALERTS.read_text(encoding="utf-8"))
    return [rule for group in data.get("groups", []) for rule in group.get("rules", [])]


@pytest.mark.parametrize("signal", sorted(REQUIRED_SIGNALS))
def test_every_required_signal_has_an_alert(signal: str):
    hints = REQUIRED_SIGNALS[signal]
    names = [str(rule.get("alert", "")) for rule in _rules()]
    assert any(any(hint.lower() in name.lower() for hint in hints) for name in names), (
        f"سیگنال {signal}: no alert. موجود: {names}"
    )


def test_every_alert_is_actionable():
    problems: list[str] = []
    seen: set[str] = set()
    for rule in _rules():
        name = str(rule.get("alert", "")).strip()
        if not name:
            problems.append("alert بدون نام")
            continue
        if name in seen:
            problems.append(f"{name}: تکراری")
        seen.add(name)
        if not str(rule.get("expr", "")).strip():
            problems.append(f"{name}: expr خالی")
        if not str(rule.get("for", "")).strip():
            problems.append(f"{name}: for ندارد")
        severity = (rule.get("labels") or {}).get("severity")
        if severity not in SEVERITIES:
            problems.append(f"{name}: severity نامعتبر ({severity})")
    assert problems == [], problems


def test_every_alert_points_at_an_existing_runbook():
    problems: list[str] = []
    for rule in _rules():
        name = str(rule.get("alert", "?"))
        runbook = (rule.get("annotations") or {}).get("runbook")
        if not runbook:
            problems.append(f"{name}: runbook ندارد")
            continue
        target = (REPO / str(runbook)).resolve()
        if not target.is_file():
            problems.append(f"{name}: runbook موجود نیست ({runbook})")
    assert problems == [], problems


def test_prometheus_actually_loads_the_rule_file():
    text = PROMETHEUS.read_text(encoding="utf-8")
    assert "alerts.yml" in text, "prometheus.yml این فایل rule را بار نمی‌کند"
    # و خود فایل هم باید معتبر و غیرخالی باشد.
    assert _rules(), "alerts.yml هیچ rule ندارد"
