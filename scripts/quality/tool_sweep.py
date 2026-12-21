#!/usr/bin/env python3
"""tool_sweep — اجرای تک‌به‌تک دروازه‌های محلی با یک جدول PASS/FAIL/SKIP.

قاعدهٔ L8 (۲۰۲۶-۱۲-۲۱): شروع هر نشست و پایان هر میکرو-لوپ. این ابزار فقط
دروازه‌های **خواندنی** را اجرا می‌کند (هیچ فایلی را بازنویسی نمی‌کند) تا خروجی‌اش
قابل‌اعتماد و بدون اثر جانبی باشد. ابزارهای کندتر با `--slow` اضافه می‌شوند.

استفاده:
    python3 scripts/quality/tool_sweep.py
    python3 scripts/quality/tool_sweep.py --json
    python3 scripts/quality/tool_sweep.py --slow            # + prove_mutations
    python3 scripts/quality/tool_sweep.py --write-evidence  # ثبت در evidence/<امروز>/TOOL-SWEEP
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from dataclasses import asdict, dataclass
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PY = sys.executable


@dataclass
class Check:
    name: str
    command: list[str]
    cwd: str = ""


@dataclass
class Result:
    name: str
    status: str
    exit_code: int
    seconds: float
    command: str
    tail: str


def pillow_python() -> str:
    """پایتونی که Pillow دارد (برای screens_diff)؛ وگرنه همان مفسر جاری."""
    candidates = [PY, "/tmp/mpvenv/bin/python", str(ROOT / ".venv/bin/python")]
    for candidate in candidates:
        if not Path(candidate).is_file():
            continue
        probe = subprocess.run(
            [candidate, "-c", "import PIL"],
            capture_output=True,
            text=True,
            check=False,
        )
        if probe.returncode == 0:
            return candidate
    return PY


def checks(slow: bool) -> list[Check]:
    py = PY
    screens_py = pillow_python()
    items = [
        Check("tool_usage_gate", [py, "scripts/tool_usage_gate.py"]),
        Check("docs_gate", [py, "scripts/docs_gate.py"]),
        Check("knowledge_map", [py, "scripts/knowledge_map.py", "--check"]),
        Check("interaction_map", [py, "scripts/interaction_map.py", "--check"]),
        Check("assemble_project_guide", [py, "scripts/assemble_project_guide.py", "--check"]),
        Check("repo_hygiene_gate", [py, "scripts/repo_hygiene_gate.py"]),
        Check("verify_crosswalk_digests", [py, "scripts/verify_crosswalk_digests.py"]),
        Check("verify_inv_crosswalks", [py, "scripts/verify_inv_crosswalks.py"]),
        Check("inv09_acceptance", [py, "scripts/inv09_acceptance.py"]),
        Check("verify_status_matrix", [py, "scripts/verify_status_matrix.py"]),
        Check("verify_release_readiness", [py, "scripts/verify_release_readiness.py"]),
        Check("verify_family_audit", [py, "scripts/verify_family_audit.py"]),
        Check("gen_flutter_theme", [py, "scripts/gen_flutter_theme.py", "--check"]),
        Check("test_digest_gate", [py, "scripts/tests/test_digest_gate.py"]),
        Check("test_stage_slice", [py, "scripts/test_stage_slice.py"]),
        Check("slop_scan", [py, "scripts/quality/slop_scan.py"]),
        Check("slop_scan_self_test", [py, "scripts/quality/slop_scan.py", "--self-test"]),
        Check("contrast_audit", [py, "scripts/quality/contrast_audit.py"]),
        Check("import_cycles", [py, "scripts/quality/import_cycles.py"]),
        Check("screens_diff_self_test", [screens_py, "scripts/quality/screens_diff.py", "--self-test"]),
        Check("skills_inventory", ["bash", "scripts/dev/sandbox/skills_inventory.sh"]),
    ]
    if slow:
        items.append(Check("prove_mutations", [py, "scripts/quality/prove_mutations.py"]))
    return items


def run_check(check: Check) -> Result:
    started = time.monotonic()
    cwd = ROOT / check.cwd if check.cwd else ROOT
    try:
        proc = subprocess.run(
            check.command,
            cwd=cwd,
            capture_output=True,
            text=True,
            timeout=900,
            check=False,
        )
        output = (proc.stdout + "\n" + proc.stderr).strip()
        code = proc.returncode
    except (OSError, subprocess.TimeoutExpired) as exc:
        output = str(exc)
        code = 2
    lines = output.splitlines()
    tail = lines[-1] if lines else ""
    status = "PASS" if code == 0 else "FAIL"
    return Result(
        name=check.name,
        status=status,
        exit_code=code,
        seconds=round(time.monotonic() - started, 2),
        command=" ".join(check.command),
        tail=tail[:240],
    )


def write_evidence(results: list[Result], stamp: str) -> Path:
    day = stamp[:10]
    out_dir = ROOT / "evidence" / day / "TOOL-SWEEP"
    out_dir.mkdir(parents=True, exist_ok=True)
    payload = {
        "generated_at": stamp,
        "command": "python3 scripts/quality/tool_sweep.py",
        "results": [asdict(r) for r in results],
        "summary": {
            "pass": sum(1 for r in results if r.status == "PASS"),
            "fail": sum(1 for r in results if r.status == "FAIL"),
        },
    }
    (out_dir / "tool-sweep.json").write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    lines = [
        "# TOOL-SWEEP",
        "",
        f"- زمان: `{stamp}`",
        f"- PASS: **{payload['summary']['pass']}** · FAIL: **{payload['summary']['fail']}**",
        "",
        "| ابزار | نتیجه | کد خروج | ثانیه | آخرین خط |",
        "|---|---|---|---|---|",
    ]
    for r in results:
        tail = r.tail.replace("|", "\\|")
        lines.append(f"| `{r.name}` | {r.status} | {r.exit_code} | {r.seconds} | {tail} |")
    lines.append("")
    (out_dir / "tool-sweep.md").write_text("\n".join(lines), encoding="utf-8")
    return out_dir


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="اجرای تک‌به‌تک دروازه‌های محلی")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--slow", action="store_true", help="prove_mutations را هم اجرا کن")
    parser.add_argument("--write-evidence", action="store_true")
    args = parser.parse_args(argv)

    stamp = datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    results = [run_check(check) for check in checks(args.slow)]
    evidence_dir: Path | None = None
    if args.write_evidence:
        evidence_dir = write_evidence(results, stamp)

    if args.json:
        print(
            json.dumps(
                {"generated_at": stamp, "results": [asdict(r) for r in results]},
                ensure_ascii=False,
                indent=2,
            )
        )
    else:
        print(f"tool_sweep · {stamp}")
        for r in results:
            print(f"  {r.status:<4} {r.name:<26} {r.seconds:>6.2f}s  {r.tail[:110]}")
        passed = sum(1 for r in results if r.status == "PASS")
        failed = len(results) - passed
        print(f"\nنتیجه: {passed} PASS · {failed} FAIL")
        if evidence_dir:
            print(f"evidence: {evidence_dir.relative_to(ROOT)}")
    return 0 if all(r.status == "PASS" for r in results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
