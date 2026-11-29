#!/usr/bin/env python3
"""QA-09 — بستهٔ شاهد (evidence bundle): یک فایل که همهٔ ادعاهای یک دور را به هم می‌بندد.

# چرا این اسکریپت

QA-09 می‌گوید شاهد باید «SHA/branch، نسخهٔ ابزارها، محیط، fixtureهای ساختگی، فرمان‌ها،
logهای پالایش‌شده، pass/fail/skip، نسخهٔ device/browser، تصاویر مجاز، review مستقل و
ریسک‌ها» را کنار هم داشته باشد. تا امروز این‌ها در ده فایل پراکنده بودند و هیچ‌چیز
نمی‌سنجید که عدد گزارش با SHA همان درخت خوانده شده است.

# چه کاری می‌کند

`manifest.json` می‌سازد با:
  • `sha`/`branch`/`tree_dirty` — از git خودِ checkout (نه از حافظه),
  • `toolchain` — نسخهٔ python/node/npm/git،
  • `results[]` — هر ورودی caller: `{name, command, exit_code, output_tail}`،
  • `counts` — `passed/failed/skipped` جمع‌شده از همان results،
  • `redactions` — تعداد پالایش‌ها؛ هیچ توکن/کلید/شمارهٔ کامل در خروجی نمی‌ماند.

# چه کاری **نمی‌کند**

ادعای review مستقل یا device را نمی‌سازد؛ آن‌ها `OWNER_DECISION`/`DEVICE_REQUIRED` هستند و
در manifest فقط به‌عنوان `pending[]` ثبت می‌شوند.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# الگوهای پالایش: کلید/توکن/شمارهٔ کامل
REDACTIONS: tuple[tuple[str, str], ...] = (
    (r"(?i)((?:secret|token|password|api)[_-]?key?)\s*[=:]\s*\S+", r"\1=<redacted>"),
    (r"(?i)\btoken\s*[=:]\s*\S+", "token=<redacted>"),
    (r"\bBearer\s+[A-Za-z0-9._-]{10,}", "Bearer <redacted>"),
    (r"\b[0-9a-f]{64}\b", "<sha256-redacted>"),
    (r"\b09\d{9}\b", "<phone-redacted>"),
    (r"\bsk-[A-Za-z0-9-]{8,}", "<key-redacted>"),
)

PENDING = ("independent_review", "device_verification", "production_secrets")


def _sh(*args: str) -> str:
    try:
        out = subprocess.run(  # noqa: S603 - آرگومان‌ها ثابت‌اند، ورودی کاربر نیست
            args, cwd=ROOT, capture_output=True, text=True, check=False
        )
    except OSError:  # pragma: no cover - git همیشه هست
        return ""
    return out.stdout.strip()


def redact(text: str) -> tuple[str, int]:
    """متن را پالایش می‌کند و تعداد پالایش‌ها را برمی‌گرداند."""
    hits = 0
    cleaned = text
    for pattern, replacement in REDACTIONS:
        cleaned, count = re.subn(pattern, replacement, cleaned)
        hits += count
    return cleaned, hits


def build(results: list[dict], *, pending: tuple[str, ...] = PENDING) -> dict:
    """manifest را از نتایج خام می‌سازد؛ خالص و قابل‌تست."""
    redacted_results: list[dict] = []
    redaction_count = 0
    counts = {"passed": 0, "failed": 0, "skipped": 0}
    for item in results:
        tail, hits = redact(str(item.get("output_tail", "")))
        redaction_count += hits
        redacted_results.append(
            {
                "name": str(item.get("name", "unnamed")),
                "command": str(item.get("command", "")),
                "exit_code": int(item.get("exit_code", 1)),
                "output_tail": tail,
                "passed": int(item.get("passed", 0)),
                "failed": int(item.get("failed", 0)),
                "skipped": int(item.get("skipped", 0)),
            }
        )
        counts["passed"] += int(item.get("passed", 0))
        counts["failed"] += int(item.get("failed", 0))
        counts["skipped"] += int(item.get("skipped", 0))

    head = _sh("git", "rev-parse", "HEAD")
    dirty = bool(_sh("git", "status", "--porcelain"))
    return {
        "generated_at": datetime.now(UTC).isoformat(timespec="seconds"),
        "sha": head,
        "branch": _sh("git", "rev-parse", "--abbrev-ref", "HEAD"),
        "tree_dirty": dirty,
        "toolchain": {
            "python": f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}",
            "node": _sh("node", "--version"),
            "npm": _sh("npm", "--version"),
            "git": _sh("git", "--version"),
        },
        "results": redacted_results,
        "counts": counts,
        "redactions": redaction_count,
        "pending": list(pending),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="QA-09 evidence bundle")
    parser.add_argument("--results", required=True, help="JSON آرایه‌ای از نتایج خام")
    parser.add_argument("--out", required=True, help="مسیر فایل manifest.json")
    args = parser.parse_args(argv)

    raw = json.loads(Path(args.results).read_text(encoding="utf-8"))
    if not isinstance(raw, list):
        print("RESULTS باید آرایه باشد", file=sys.stderr)  # noqa: T201
        return 2
    manifest = build(raw)
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    digest = hashlib.sha256(out.read_bytes()).hexdigest()
    print(  # noqa: T201 - خروجی CLI است
        f"manifest نوشته شد: {out} · sha={manifest['sha'][:12]} · "
        f"passed={manifest['counts']['passed']} failed={manifest['counts']['failed']} "
        f"skipped={manifest['counts']['skipped']} redactions={manifest['redactions']} "
        f"digest={digest[:12]}"
    )
    return 0 if manifest["counts"]["failed"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
