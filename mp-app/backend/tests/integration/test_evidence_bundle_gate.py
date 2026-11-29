"""G31 `EVIDENCE_BUNDLE_MANIFEST` — QA-09: بستهٔ شاهد، ماشین‌ساخته و پالایش‌شده.

# چرا این گیت

QA-09 فهرست طولانی می‌خواهد (SHA، ابزار، فرمان، pass/fail/skip، پالایش، pending). اگر این
بسته دستی نوشته شود، همان کلاس خطای «عدد بی‌فرمان» برمی‌گردد. اسکریپت
`scripts/evidence_bundle.py` آن را می‌سازد و این گیت سه چیز را قفل می‌کند:

۱. `sha` در manifest **همان** HEAD این checkout است (نه یک رشتهٔ دستی).
۲. پالایش واقعاً کار می‌کند: secret/token/Bearer/۶۴-هکس/شمارهٔ کامل از `output_tail` می‌روند.
۳. `pending` همیشه شامل review مستقل و device است — بستهٔ شاهد نباید آن‌ها را «انجام‌شده» جا بزند.
"""

from __future__ import annotations

import importlib.util
import json
import subprocess
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "evidence_bundle.py"


def _module():
    spec = importlib.util.spec_from_file_location("evidence_bundle", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


EB = _module()


def _head() -> str:
    return subprocess.run(
        ["git", "rev-parse", "HEAD"], cwd=REPO, capture_output=True, text=True, check=True
    ).stdout.strip()


def test_manifest_pins_the_real_head_and_counts():
    manifest = EB.build(
        [
            {
                "name": "backend",
                "command": "pytest -q",
                "exit_code": 0,
                "passed": 2475,
                "skipped": 3,
            },
            {
                "name": "studio",
                "command": "vitest run",
                "exit_code": 0,
                "passed": 538,
                "skipped": 15,
            },
        ]
    )
    assert manifest["sha"] == _head()
    assert manifest["counts"] == {"passed": 3013, "failed": 0, "skipped": 18}
    for key in ("branch", "tree_dirty", "toolchain", "results", "redactions", "pending"):
        assert key in manifest
    assert manifest["toolchain"]["python"] and manifest["toolchain"]["git"]


@pytest.mark.parametrize(
    "leak",
    [
        "MP_SECRET_KEY=abc123realsecret",
        "Authorization: Bearer abcdefghijklmnop",
        "token: 4f3c2b1a" + "0" * 56,
        "phone 09121234567",
        "key sk-live-abcdef123456",
    ],
)
def test_manifest_redacts_secrets_and_phones(leak: str):
    manifest = EB.build(
        [{"name": "run", "command": "x", "exit_code": 0, "output_tail": f"log line: {leak}"}]
    )
    tail = manifest["results"][0]["output_tail"]
    assert leak not in tail, tail
    assert manifest["redactions"] >= 1
    assert "redacted" in tail


def test_pending_never_claims_review_or_device_done():
    manifest = EB.build([{"name": "run", "command": "x", "exit_code": 0}])
    assert "independent_review" in manifest["pending"]
    assert "device_verification" in manifest["pending"]


def test_cli_writes_a_parseable_manifest(tmp_path):
    results = tmp_path / "results.json"
    results.write_text(
        json.dumps([{"name": "backend", "command": "pytest", "exit_code": 0, "passed": 3}]),
        encoding="utf-8",
    )
    out = tmp_path / "BUNDLE" / "manifest.json"
    code = EB.main(["--results", str(results), "--out", str(out)])
    assert code == 0
    data = json.loads(out.read_text(encoding="utf-8"))
    assert data["sha"] == _head()
    assert data["counts"]["passed"] == 3
