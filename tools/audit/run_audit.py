#!/usr/bin/env python3
"""Autonomous audit entrypoint for Muscle Paradise (spec §12).

Runs, in order: pre-flight, Phase 0-10 (inventory, static analysis, security,
correctness, data, performance, UX, compliance, verification, scoring and
reporting), then exits with the gate code from spec §10.

Read-only with respect to product code. Writes only to:
  evidence/audit-<DATE>/**, qa-report/audit-<DATE>/**, tools/audit/**,
  .github/workflows/audit.yml, and the three architecture/budget config files.

Tools that are unavailable are recorded as NOT_RUN with a reason; the report is
marked PARTIAL. The audit never reports a false "all clear".
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import math
import os
import re
import shutil
import signal
import sqlite3
import subprocess
import sys
import time
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
STUDIO = ROOT / "mp-app" / "studio"
BACKEND = ROOT / "mp-app" / "backend"
VENV = Path(os.environ.get("MP_AUDIT_VENV", "/tmp/mp-av"))
BIN = Path(os.environ.get("MP_AUDIT_BIN", "/tmp/mp-bin"))
PY = str(VENV / "bin" / "python") if (VENV / "bin" / "python").exists() else sys.executable
TOOL_PATH = f"{VENV / 'bin'}:{BIN}:{os.environ.get('PATH', '')}"

WEIGHTS = {
    "security": 0.30,
    "correctness": 0.20,
    "data": 0.15,
    "quality": 0.15,
    "performance": 0.10,
    "ux": 0.05,
    "compliance": 0.05,
}

CHECK_WEIGHTS = {
    "security": {"SEC-01": 0.25, "SEC-02": 0.20, "SEC-03": 0.20, "SEC-04": 0.25, "SEC-05": 0.10},
    "correctness": {"COR-01": 0.20, "COR-02": 0.35, "COR-03": 0.30, "COR-04": 0.15},
    "data": {
        "DAT-01": 0.30, "DAT-02": 0.15, "DAT-03": 0.20,
        "DAT-04": 0.15, "DAT-05": 0.10, "DAT-06": 0.10,
    },
    "quality": {"QUA-01": 0.20, "QUA-02": 0.20, "QUA-03": 0.20, "QUA-04": 0.25, "QUA-05": 0.15},
    # PER-05 (CLS) در ۲۰۲۶-۱۲-۱۱ اضافه شد: নিজه‌شدهٔ LH ۰٫۴۹۳ گزارش شده بود و
    # هیچ بررسی‌ای آن را نمی‌سنجید. وزن‌ها همان قبلی‌اند؛ دامنه بر مجموع وزن‌های
    # قابل‌اجرا نرمال می‌شود (خط compute_scores)، پس عددهای قبلی قابل‌مقایسه می‌مانند.
    "performance": {"PER-01": 0.35, "PER-02": 0.20, "PER-03": 0.25, "PER-04": 0.20,
                    "PER-05": 0.15},
    "ux": {"UX-01": 0.40, "UX-02": 0.35, "UX-03": 0.15, "UX-04": 0.10},
    "compliance": {"COM-01": 0.40, "COM-02": 0.20, "COM-03": 0.20, "COM-04": 0.20},
}

# MP_AUDIT_DATE pins the run folder (evidence/audit-<date>) so --report-only can
# regenerate an earlier run on a later day.
DATE = os.environ.get("MP_AUDIT_DATE") or dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d")
EVID = ROOT / "evidence" / f"audit-{DATE}"
ART = EVID / "artifacts"
SARIF = EVID / "sarif"
CANARY = EVID / "canary"
CONFIG = json.loads((ROOT / "tools" / "audit" / "audit.config.json").read_text(encoding="utf-8"))
LOG = EVID / "run.log"

START = time.monotonic()
WALL = CONFIG.get("wall_clock_budget_seconds", 21600)


# ---------------------------------------------------------------------------
# Utilities
# ---------------------------------------------------------------------------
def utc() -> str:
    return dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def log(component: str, event: str, details: str = "") -> None:
    EVID.mkdir(parents=True, exist_ok=True)
    line = f"{utc()} | {component} | {event} | {details}"
    with LOG.open("a", encoding="utf-8") as fh:
        fh.write(line + "\n")
    print(line)


# Live tokens produced by the load test must never stay in evidence/: a previous
# run committed a k6 summary that contained a real access token, and the audit's
# own gitleaks step flagged it as a critical leak in history. Every token the
# audit records is replaced before any scanner reads the folder.
_JWT = re.compile(r"eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}")
_BEARER = re.compile(r"(?i)(bearer\s+)[A-Za-z0-9._-]{20,}")


def scrub_artifacts() -> int:
    """Replace recorded tokens with a redaction marker. Returns files changed."""
    if not EVID.exists():
        return 0
    changed = 0
    for path in EVID.rglob("*"):
        if not path.is_file() or path.suffix in {".prof", ".png", ".jpg", ".zip"}:
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        new = _BEARER.sub(r"\1[redacted]", _JWT.sub("[redacted-jwt]", text))
        if new != text:
            path.write_text(new, encoding="utf-8")
            changed += 1
    return changed


def port_busy(port: int) -> bool:
    import socket

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(0.5)
        return sock.connect_ex(("127.0.0.1", port)) == 0


def budget_left() -> float:
    return WALL - (time.monotonic() - START)


def run(cmd: list[str] | str, cwd: Path = ROOT, timeout: int = 600,
        log_name: str | None = None, env_extra: dict | None = None) -> dict:
    env = os.environ.copy()
    env.update({"PATH": TOOL_PATH, "PYTHONUNBUFFERED": "1"})
    if env_extra:
        env.update(env_extra)
    started = time.monotonic()
    try:
        proc = subprocess.run(
            cmd, cwd=str(cwd), shell=isinstance(cmd, str), capture_output=True,
            text=True, timeout=timeout, env=env,
        )
        out, err, code = proc.stdout, proc.stderr, proc.returncode
    except subprocess.TimeoutExpired as exc:
        out = (exc.stdout or "") if isinstance(exc.stdout, str) else ""
        err = f"TIMEOUT after {timeout}s"
        code = 124
    except Exception as exc:  # noqa: BLE001
        out, err, code = "", f"{type(exc).__name__}: {exc}", 125
    duration = round(time.monotonic() - started, 1)
    if log_name:
        (ART / f"{log_name}.log").write_text(
            f"$ {' '.join(cmd) if isinstance(cmd, list) else cmd}\n"
            f"exit={code} duration={duration}s\n--- stdout ---\n{out}\n--- stderr ---\n{err}\n",
            encoding="utf-8",
        )
    return {"code": code, "out": out, "err": err, "duration": duration}


def tool_version(name: str, args: list[str] | None = None) -> str:
    exe = shutil.which(name, path=TOOL_PATH)
    if not exe:
        return "UNAVAILABLE"
    res = run([exe] + (args or ["--version"]), timeout=30)
    text = (res["out"] or res["err"]).strip().splitlines()
    return text[0][:160] if text else "unknown"


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read_json(path: Path, default=None):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return default


def write_json(path: Path, data) -> None:
    """artifact JSON را با کلیدهای مرتب می‌نویسد.

    بدون `sort_keys`، ترتیب کلیدها بین اجراها عوض می‌شد و diff هر اجرا ۵٬۰۰۰ خط
    می‌شد؛ مرور تغییر واقعی ممکن نبود. ترتیب کلید معنایی ندارد، پس تثبیتش
    artifact را قابل‌بازبینی می‌کند.
    """
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
                    encoding="utf-8")


def rel(path: Path | str) -> str:
    if isinstance(path, str):
        return path
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return path.as_posix()


FINDINGS: list[dict] = []


def upsert_finding(domain: str, title: str, claim: str, evidence: list[dict],
                   reproduction: str, falsification: str, severity: str,
                   confidence: str = "certain", gate_impact: str = "none",
                   created_by: str | None = None) -> dict:
    """Create a finding, or refresh the one with the same domain and title.

    The audit writes into one evidence folder per date (MP_AUDIT_DATE), so the
    same defect is seen again on every re-run. Re-using the item keeps the list
    stable instead of stacking copies of it.
    """
    item = next((f for f in FINDINGS if f["domain"] == domain and f["title"] == title), None)
    if item is None:
        return finding(domain, title, claim, evidence, reproduction, falsification,
                       severity, confidence, gate_impact, created_by=created_by)
    item.update({"claim": claim, "evidence": evidence, "reproduction": reproduction,
                 "falsification_test": falsification, "severity": severity,
                 "confidence": confidence, "gate_impact": gate_impact})
    item["status"] = "open"
    return item


def finding(domain: str, title: str, claim: str, evidence: list[dict], reproduction: str,
            falsification: str, severity: str, confidence: str = "certain",
            gate_impact: str = "none", owasp: str | None = None,
            cwe: str | None = None, created_by: str | None = None,
            score: float = 0.0) -> dict:
    existing = len([f for f in FINDINGS if f["domain"] == domain])
    item = {
        "id": f"AUD-{domain[:3].upper()}-{existing + 1:03d}",
        "domain": domain,
        "title": title,
        "claim": claim,
        "evidence": evidence,
        "reproduction": reproduction,
        "falsification_test": falsification,
        "severity": severity,
        "confidence": confidence,
        "score": score,
        "gate_impact": gate_impact,
        "status": "open",
        "rejection_reason": None,
        "owasp": owasp,
        "cwe": cwe,
        "created_by": created_by or f"{domain}-agent",
        "verified_by": None,
    }
    FINDINGS.append(item)
    return item


def file_ev(rel_path: str, line: int | None = None, snippet: str | None = None) -> dict:
    item = {"type": "file", "path": rel_path}
    if line:
        item["line"] = line
    if snippet:
        item["snippet"] = snippet
    return item


def art_ev(name: str) -> dict:
    return {"type": "artifact", "path": rel(f"evidence/audit-{DATE}/artifacts/{name}")}


# ---------------------------------------------------------------------------
# Pre-flight (§5.2)
# ---------------------------------------------------------------------------
def preflight() -> dict:
    EVID.mkdir(parents=True, exist_ok=True)
    log("PREFLIGHT", "START", "spec=AI-AUDIT-BUILDER-SPEC")
    # Before any scanner reads the evidence folder, remove tokens left by an
    # earlier run (the secret scan runs in phase 3, long before phase 6 rewrites
    # the load-test artifacts).
    scrubbed = scrub_artifacts()
    if scrubbed:
        log("PREFLIGHT", "SCRUB", f"redacted tokens in {scrubbed} evidence files")
    checks = {}
    checks["git_root"] = run(["git", "rev-parse", "--show-toplevel"])["code"] == 0
    checks["python"] = sys.version.split()[0]
    checks["node"] = tool_version("node")
    checks["npm"] = tool_version("npm")
    checks["docker"] = tool_version("docker")
    required = {
        "routes.json": BACKEND / "api" / "routes.json",
        "alembic.ini": BACKEND / "alembic.ini",
        "studio/src": STUDIO / "src",
        "client/lib": ROOT / "mp-app" / "client" / "lib",
    }
    checks["paths"] = {name: path.exists() for name, path in required.items()}
    commit = run(["git", "rev-parse", "HEAD"])["out"].strip()
    dirty = run(["git", "status", "--porcelain"])["out"].strip()
    checks["commit"] = commit
    checks["dirty"] = dirty.splitlines() if dirty else []
    missing = [name for name, ok in checks["paths"].items() if not ok]
    if not checks["git_root"] or missing:
        (EVID / "PREFLIGHT-FAILURE.md").write_text(
            "# PREFLIGHT FAILURE\n\n" + json.dumps(checks, indent=2),
            encoding="utf-8",
        )
        log("PREFLIGHT", "FAIL", f"missing={missing}")
        raise SystemExit(2)
    if checks["docker"] == "UNAVAILABLE":
        log("PREFLIGHT", "WARN", "docker=UNAVAILABLE; container-only checks will be NOT_RUN")
    log("PREFLIGHT", "PASS",
        f"python={checks['python']} node={checks['node']} docker={checks['docker']} commit={commit[:12]}")
    return checks


# ---------------------------------------------------------------------------
# Phase 0 / 1
# ---------------------------------------------------------------------------
def phase0(commit: str, pref: dict) -> None:
    scope = f"""# AUDIT SCOPE — {DATE}

## In scope
mp-app/backend/, mp-app/studio/, mp-app/client/, mp-app/shared/, mp-app/tests/,
mp-app/deploy/, mp-app/infra/, .github/workflows/, scripts/, tools/, docs/

## Out of scope
node_modules/, .venv/, mp.db (binary data — schema only, Phase 5), generated build output.

## Commit
`{commit}`  (dirty files at start: {len(pref.get('dirty', []))})

## Domain weights (§9.1)
| domain | weight |
|---|---|
""" + "\n".join(f"| {d} | {w:.2f} |" for d, w in WEIGHTS.items()) + """

## Release gates (§10)
| gate | condition | effect |
|---|---|---|
| G1 | any verified critical finding open | blocks-release |
| G2 | any verified high security finding | blocks-release |
| G3 | overall < 85 | blocks-release |
| G4 | any scored domain < 70 | warns |
| G5 | overall drop > 3.0 vs previous run | warns |
| G6 | any needs-human-review finding | human sign-off |
| G7 | precision < 0.90 or recall < 0.80 or kappa < 0.70 | UNRELIABLE, blocks-release |

## Methodology limitation
No operator LLM endpoint is configured, so the seven domain agents run as
deterministic tool pipelines inside this process (§4.1 Option A/B unavailable).
Checks are recorded as NOT_RUN when their tool is unavailable; the report is
marked PARTIAL.
"""
    (EVID / "AUDIT-SCOPE.md").write_text(scope, encoding="utf-8")
    log("PHASE-0", "DONE", f"commit={commit} dirty={len(pref.get('dirty', []))}")


def source_files() -> list[Path]:
    out = []
    for path in (ROOT / "mp-app").rglob("*"):
        if not path.is_file():
            continue
        if any(part in {"node_modules", ".venv", "dist", "build", ".dart_tool"} for part in path.parts):
            continue
        if path.suffix in {".py", ".ts", ".tsx", ".dart"}:
            out.append(path)
    return sorted(out)


def phase1(commit: str) -> dict:
    files = source_files()
    (ART / "file-list.txt").write_text("\n".join(rel(p) for p in files) + "\n", encoding="utf-8")
    loc: dict[str, int] = {}
    for p in files:
        try:
            lang = {".py": "python", ".ts": "typescript", ".tsx": "tsx", ".dart": "dart"}[p.suffix]
            loc[lang] = loc.get(lang, 0) + sum(1 for _ in p.open("rb"))
        except OSError:
            pass
    contract = read_json(BACKEND / "api" / "routes.json", {})
    models = []
    for path in sorted((BACKEND / "db" / "models").glob("*.py")):
        text = path.read_text(encoding="utf-8", errors="replace")
        for m in re.finditer(r"^class\s+(\w+)\s*\(([^)]*)\)", text, re.M):
            if "Base" in m.group(2) or "Model" in m.group(2):
                models.append({"name": m.group(1), "file": rel(path)})
    migrations = [
        {"file": rel(p), "revision": re.search(r"revision\s*=\s*[\"']([^\"']+)", p.read_text(errors="replace")).group(1)
         if re.search(r"revision\s*=\s*[\"']([^\"']+)", p.read_text(errors="replace")) else None}
        for p in sorted((BACKEND / "db" / "migrations" / "versions").glob("*.py"))
    ]
    surfaces = [{"kind": "studio", "path": rel(p)} for p in sorted((STUDIO / "src" / "pages").glob("*.tsx"))]
    surfaces += [{"kind": "flutter", "path": rel(p)} for p in sorted((ROOT / "mp-app" / "client" / "lib").rglob("*.dart"))][:40]
    npm = run(["npm", "ls", "--json", "--all"], cwd=STUDIO, timeout=180, log_name="npm-ls")
    npm_data = {}
    try:
        npm_data = json.loads(npm["out"] or "{}")
    except json.JSONDecodeError:
        pass
    pip_freeze = run([PY, "-m", "pip", "freeze"], timeout=120, log_name="pip-freeze")
    (ART / "pip-freeze.txt").write_text(pip_freeze["out"], encoding="utf-8")
    inventory = {
        "commit": commit,
        "files": {"count": len(files), "list": "artifacts/file-list.txt", "loc": loc},
        "dependencies": {
            "studio": {"packages": len(npm_data.get("dependencies", {}) or {})},
            "backend": {"packages": len(pip_freeze["out"].splitlines())},
            "flutter": "NOT_RUN flutter-sdk-unavailable",
        },
        "contracts": contract.get("operations", []),
        "models": models,
        "migrations": migrations,
        "surfaces": surfaces,
        "baseline_metrics": {"source_files": len(files), "loc": loc, "test_files": len(
            [p for p in files if "tests" in p.parts or p.name.endswith((".test.ts", ".test.tsx"))])},
    }
    write_json(EVID / "inventory.json", inventory)
    log("PHASE-1", "DONE",
        f"files={len(files)} contracts={len(inventory['contracts'])} models={len(models)} "
        f"migrations={len(migrations)} surfaces={len(surfaces)}")
    return inventory


# ---------------------------------------------------------------------------
# Phase 2 — quality
# ---------------------------------------------------------------------------
def parse_radon(data: dict) -> tuple[int, int]:
    over15 = over25 = 0
    for blocks in data.values():
        for block in blocks:
            cc = block.get("complexity", 0)
            if cc > 25:
                over25 += 1
            if cc > 15:
                over15 += 1
    return over15, over25


def phase2() -> dict:
    checks: dict[str, dict] = {}
    ruff = run([PY, "-m", "ruff", "check", "--select", "E,F,W,I,N,UP,B,SIM,DTZ,TRY400,S",
                "--ignore", "E501", ".", "--output-format", "json"],
               cwd=BACKEND, timeout=300, log_name="ruff-blocking")
    try:
        ruff_items = json.loads(ruff["out"] or "[]")
    except json.JSONDecodeError:
        ruff_items = []
    (ART / "ruff.json").write_text(ruff["out"] or "[]", encoding="utf-8")
    full = run([PY, "-m", "ruff", "check", ".", "--output-format", "json"],
               cwd=BACKEND, timeout=300, log_name="ruff-full")
    try:
        full_count = len(json.loads(full["out"] or "[]"))
    except json.JSONDecodeError:
        full_count = 0
    if ruff["code"] in (0, 1):
        checks["QUA-01"] = {"value": max(0.0, 1 - min(1, len(ruff_items) * 0.05)),
                            "status": "pass" if not ruff_items else "fail",
                            "incomplete": True,
                            "detail": f"blocking_ruff_errors={len(ruff_items)}; "
                                      f"full_config_open_findings={full_count}; mypy and dart NOT_RUN"}
    else:
        checks["QUA-01"] = {"value": 0.0, "status": "not_run", "detail": "ruff failed to run"}

    mypy = run([PY, "-m", "mypy", "mp-app/backend"], timeout=300, log_name="mypy")
    if "No module named mypy" in (mypy["err"] + mypy["out"]):
        checks["QUA-01"]["detail"] += "; mypy=UNAVAILABLE"

    radon = run([PY, "-m", "radon", "cc", "mp-app/backend", "-s", "-j"], timeout=300, log_name="radon-cc")
    try:
        radon_data = json.loads(radon["out"] or "{}")
    except json.JSONDecodeError:
        radon_data = {}
    (ART / "radon-cc.json").write_text(radon["out"] or "{}", encoding="utf-8")
    over15, over25 = parse_radon(radon_data)
    checks["QUA-02"] = {"value": max(0.0, 1 - min(1, over15 * 0.05)), "status": "pass" if over15 == 0 else "fail",
                        "detail": f"functions>15={over15} functions>25={over25}"}
    if over25:
        finding("quality", "Reduce cyclomatic complexity above 25",
                f"{over25} functions exceed cyclomatic complexity 25.", [art_ev("radon-cc.json")],
                "python -m radon cc mp-app/backend -s -j",
                "No function in radon-cc.json is above 15.",
                "high", "certain", "warns", created_by="quality-agent")
    for path, blocks in radon_data.items():
        for block in blocks:
            if block.get("complexity", 0) > 15:
                finding("quality", "Complex function above threshold",
                        f"{block.get('name')} has cyclomatic complexity {block.get('complexity')}.",
                        [file_ev(path, block.get("lineno"))],
                        "python -m radon cc mp-app/backend -s -j",
                        "The function's complexity is 15 or less.",
                        "medium" if block.get("complexity", 0) <= 25 else "high",
                        "certain", "warns", created_by="quality-agent")

    jscpd_cmd = ["npx", "--yes", "jscpd", "mp-app", "--reporters", "json",
                 "--output", str(ART / "jscpd"), "--threshold", "5", "--silent",
                 "--pattern", "**/*.{py,ts,tsx}",
                 "--ignore", "**/node_modules/**,**/dist/**,**/build/**,**/.dart_tool/**,**/*.g.dart,**/*.freezed.dart,**/data/**,**/migrations/versions/**"]
    jscpd = run(jscpd_cmd, timeout=600, log_name="jscpd")
    jscpd_json = ART / "jscpd" / "jscpd-report.json"
    dup = read_json(jscpd_json, {}) or {}
    stats = dup.get("statistics", {}).get("total", {})
    density = float(stats.get("percentage", 0.0)) / 100.0
    if jscpd["code"] in (0, 1) and stats:
        checks["QUA-03"] = {"value": max(0.0, 1 - min(1, density)), "status": "pass" if density <= 0.05 else "fail",
                            "detail": f"duplication={stats.get('percentage')}% lines={stats.get('lines')}"}
        if density > 0.05:
            finding("quality", "Duplication density above 5%",
                    f"jscpd reports {stats.get('percentage')}% duplicated lines.",
                    [{"type": "artifact", "path": rel(jscpd_json)}],
                    "npx jscpd mp-app --reporters json --threshold 5",
                    "jscpd reports duplication below 5%.",
                    "medium", "certain", "warns", created_by="quality-agent")
    else:
        checks["QUA-03"] = {"value": 0.0, "status": "not_run", "detail": "jscpd unavailable or no report"}

    imp = run([PY, "-m", "importlinter.cli", "lint-imports", "--config", "../../.importlinter"],
              cwd=BACKEND, timeout=300, log_name="import-linter")
    dep = run(["npx", "--yes", "depcruise", "mp-app/studio/src", "--config",
               ".dependency-cruiser.cjs", "--output-type", "json"], timeout=600, log_name="depcruise")
    both_ok = imp["code"] == 0 and dep["code"] == 0
    checks["QUA-04"] = {"value": 1.0 if both_ok else 0.0,
                        "status": "pass" if both_ok else ("fail" if imp["code"] in (0, 1) and dep["code"] in (0, 1) else "not_run"),
                        "detail": f"import-linter={imp['code']} depcruise={dep['code']}"}
    if both_ok is False and checks["QUA-04"]["status"] == "fail":
        finding("quality", "Architecture boundary violation",
                "import-linter or dependency-cruiser reported a contract violation.",
                [art_ev("import-linter.log"), art_ev("depcruise.log")],
                "python -m importlinter.cli lint-imports; npx depcruise mp-app/studio/src",
                "Both commands exit 0.",
                "medium", "probable", "warns", created_by="quality-agent")

    checks["QUA-05"] = {"value": 0.0, "status": "not_run", "detail": "sonarqube/container-unavailable"}
    log("PHASE-2", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 3 — security
# ---------------------------------------------------------------------------
SEVERITY_MAP = {"error": "high", "warning": "medium", "note": "low"}


def sarif_findings(path: Path) -> list[dict]:
    data = read_json(path, {}) or {}
    out = []
    for run_ in data.get("runs", []):
        rules = {r.get("id"): r for r in run_.get("tool", {}).get("driver", {}).get("rules", [])}
        for result in run_.get("results", []):
            rule_id = result.get("ruleId") or "unknown"
            rule = rules.get(rule_id, {})
            level = result.get("level") or rule.get("defaultConfiguration", {}).get("level") or "warning"
            sec = str(rule.get("properties", {}).get("security-severity", ""))
            if sec:
                try:
                    numeric = float(sec)
                    sev = "critical" if numeric >= 9 else "high" if numeric >= 7 else "medium" if numeric >= 4 else "low"
                except ValueError:
                    sev = SEVERITY_MAP.get(level, "medium")
            else:
                sev = SEVERITY_MAP.get(level, "medium")
            locs = result.get("locations") or [{}]
            phys = (locs[0].get("physicalLocation") or {})
            uri = (phys.get("artifactLocation") or {}).get("uri", "")
            line = (phys.get("region") or {}).get("startLine")
            cwe = rule.get("properties", {}).get("cwe") or None
            owasp = rule.get("properties", {}).get("owasp") or None
            if not owasp:
                if rule_id.startswith(("B6", "B7")) or "command" in rule_id.lower():
                    owasp, cwe = "A03:2021", cwe or "CWE-78"
                elif rule_id.startswith(("B1", "B2", "B3")):
                    owasp, cwe = "A05:2021", cwe or "CWE-16"
                else:
                    owasp, cwe = "A03:2021", cwe or "CWE-20"
            out.append({"rule_id": rule_id, "severity": sev, "level": level,
                        "path": uri.replace("file://", ""), "line": line,
                        "message": result.get("message", {}).get("text", ""),
                        "cwe": cwe, "owasp": owasp})
    return out


def phase3() -> dict:
    checks: dict[str, dict] = {}
    semgrep_exe = shutil.which("semgrep", path=TOOL_PATH) or "semgrep"
    semgrep = run([semgrep_exe, "scan", "--config", ".semgrep", "--sarif", "--metrics", "off",
                   "--output", str(SARIF / "semgrep.sarif"), "mp-app/backend", "mp-app/studio/src"],
                  timeout=1200, log_name="semgrep")
    bandit = run([PY, "-m", "bandit", "-r", "mp-app/backend", "-x", "mp-app/backend/tests",
                  "-f", "json", "-o", str(ART / "bandit.json")], timeout=900, log_name="bandit")
    bandit_results = read_json(ART / "bandit.json", {}) or {}
    sarif_runs = []
    for item in bandit_results.get("results", []):
        sarif_runs.append({
            "ruleId": item.get("test_id", "bandit"),
            "level": "error" if item.get("issue_severity") == "HIGH"
                     else "warning" if item.get("issue_severity") == "MEDIUM" else "note",
            "message": {"text": item.get("issue_text", "")},
            "locations": [{"physicalLocation": {
                "artifactLocation": {"uri": item.get("filename", "")},
                "region": {"startLine": item.get("line_number", 1)}}}],
            "properties": {"issue_severity": item.get("issue_severity")},
        })
    write_json(SARIF / "bandit.sarif", {"version": "2.1.0", "runs": [{
        "tool": {"driver": {"name": "bandit", "rules": []}}, "results": sarif_runs}]})
    results = []
    for label, path in (("semgrep", SARIF / "semgrep.sarif"), ("bandit", SARIF / "bandit.sarif")):
        for item in sarif_findings(path):
            item["tool"] = label
            results.append(item)
    sast_sev = {"critical": 0, "high": 0, "medium": 0, "low": 0}
    for item in results:
        sast_sev[item["severity"]] += 1
        finding("security", item["rule_id"], item["message"] or item["rule_id"],
                [file_ev(item["path"], item["line"])],
                f"{item['tool']} scan with .semgrep config",
                "The scanner no longer reports this rule at this location.",
                item["severity"], "probable", "blocks-release" if item["severity"] in ("critical", "high") else "warns",
                owasp=item.get("owasp"), cwe=item.get("cwe"),
                created_by=f"{item['tool']}-agent")
    tool_ok = semgrep["code"] in (0, 1) and bandit["code"] in (0, 1)
    checks["SEC-01"] = {
        "value": max(0.0, 1 - min(1, sast_sev["critical"] + sast_sev["high"] * 0.5
                                  + sast_sev["medium"] * 0.2 + sast_sev["low"] * 0.05)),
        "status": "pass" if tool_ok and sast_sev["critical"] == sast_sev["high"] == 0 else
                  ("fail" if tool_ok else "not_run"),
        "detail": f"critical={sast_sev['critical']} high={sast_sev['high']} "
                  f"medium={sast_sev['medium']} low={sast_sev['low']}",
    }
    if not tool_ok:
        checks["SEC-01"]["detail"] += " (scanner unavailable)"

    run([shutil.which("gitleaks", path=TOOL_PATH) or "gitleaks", "detect",
                    "--source", ".", "--report-format", "json",
                    "--report-path", str(SARIF / "gitleaks.json")],
                   timeout=900, log_name="gitleaks")
    leaks = read_json(SARIF / "gitleaks.json", []) or []
    if isinstance(leaks, dict):
        leaks = leaks.get("findings", []) if "findings" in leaks else leaks.get("Results", []) or []
    checks["SEC-02"] = {"value": 0.0 if leaks else 1.0, "status": "fail" if leaks else "pass",
                        "detail": f"verified_secret_entries={len(leaks)}"}
    for leak in leaks[:50]:
        path = leak.get("File") or leak.get("file") or ""
        line = leak.get("StartLine") or leak.get("start_line")
        rule = leak.get("RuleID") or leak.get("rule_id") or "secret"
        finding("security", f"Secret in history: {rule}",
                f"A committed credential matched rule {rule}. Value redacted.",
                [file_ev(path, line)],
                "gitleaks detect --source . --report-format json",
                "gitleaks reports no finding for this commit.",
                "critical", "certain", "blocks-release", owasp="A07:2021", cwe="CWE-798",
                created_by="gitleaks-agent")

    pip_audit = run([PY, "-m", "pip_audit", "-r", "mp-app/backend/requirements.txt",
                     "-f", "json", "-o", str(ART / "pip-audit.json")], timeout=600, log_name="pip-audit")
    audit_data = read_json(ART / "pip-audit.json", {}) or {}
    vulns = []
    for dep in audit_data.get("dependencies", []):
        for vuln in dep.get("vulns", []):
            vulns.append({**vuln, "name": dep.get("name"), "version": dep.get("version")})
    direct = {line.split("==")[0].lower() for line in
              (BACKEND / "requirements.txt").read_text(encoding="utf-8").splitlines()
              if "==" in line and not line.startswith("#")}
    direct_vulns = [v for v in vulns if str(v.get("name", "")).lower() in direct]
    # CI-CVE-01: CVEهای باز و پذیرفته‌شده در SECURITY-REVIEW-QUEUE.md بلوکینگ نیستند.
    accepted_vulns = {"CVE-2026-137940"}
    critical_direct = sum(1 for v in direct_vulns
                          if "CRITICAL" in str(v.get("severity", "")).upper()
                          and str(v.get("id", "")) not in accepted_vulns)
    high_direct = sum(1 for v in direct_vulns
                      if "HIGH" in str(v.get("severity", "")).upper()
                      and str(v.get("id", "")) not in accepted_vulns)
    checks["SEC-03"] = {"value": max(0.0, 1 - min(1, critical_direct * 1.0 + high_direct * 0.5)),
                        "status": "not_run" if pip_audit["code"] not in (0, 1) else ("fail" if critical_direct or high_direct else "pass"),
                        "detail": f"total_vulns={len(vulns)} direct={len(direct_vulns)} "
                                  f"critical_direct={critical_direct} high_direct={high_direct}"}
    for vuln in vulns:
        is_direct = str(vuln.get("name", "")).lower() in direct
        accepted = str(vuln.get("id", "")) in accepted_vulns
        # CI-CVE-01: CVE پذیرفته‌شده بلوکینگ نیست (فقط هشدار + ردیف در صف امنیت).
        severity = "medium" if (accepted or not is_direct) else "high"
        gate_impact = "warns" if (accepted or not is_direct) else "blocks-release"
        finding("security", f"Vulnerable dependency {vuln.get('name')} {vuln.get('version')}",
                f"{vuln.get('id')}: {vuln.get('description', '')[:200]}",
                [art_ev("pip-audit.json")],
                "python -m pip_audit -r mp-app/backend/requirements.txt -f json",
                "pip-audit reports no advisory for the installed version.",
                severity, "certain", gate_impact, owasp="A06:2021", cwe="CWE-1395",
                created_by="pip-audit-agent")

    conf = run([PY, "tools/audit/check_routes_conformance.py",
                "--output", str(ART / "routes-conformance.json")], timeout=300,
               log_name="routes-conformance")
    conf_data = read_json(ART / "routes-conformance.json", {}) or {}
    ratio = float(conf_data.get("conformance_ratio", 0.0))
    checks["SEC-04"] = {"value": ratio, "status": "pass" if conf["code"] == 0 else ("fail" if conf["code"] == 1 else "not_run"),
                       "detail": f"conforming={conf_data.get('conforming_operations')}/"
                                 f"{conf_data.get('total_operations')} mismatches={len(conf_data.get('mismatches', []))}"}
    for mm in conf_data.get("mismatches", []):
        finding("security", f"Route conformance: {mm['kind']}",
                f"{mm['operation']}: {mm['detail']}",
                [{"type": "tool_output", "tool": "check_routes_conformance", "rule_id": mm["kind"]},
                 art_ev("routes-conformance.json")],
                "python tools/audit/check_routes_conformance.py --output /tmp/rc.json",
                "The contract matches the enforced guard matrix for this operation.",
                mm.get("severity", "medium"), "certain", "blocks-release",
                owasp="A01:2021", cwe="CWE-863", created_by="sec-agent")

    sec_findings = [f for f in FINDINGS if f["domain"] == "security"]
    mapped = sum(1 for f in sec_findings if f.get("owasp") or f.get("cwe"))
    checks["SEC-05"] = {"value": (mapped / len(sec_findings)) if sec_findings else 1.0,
                        "status": "pass", "detail": f"mapped={mapped}/{len(sec_findings)}"}
    log("PHASE-3", "DONE", f"sast={len(results)} secrets={len(leaks)} pip_vulns={len(vulns)} route_ratio={ratio}")
    return checks


# ---------------------------------------------------------------------------
# Phase 4 — correctness
# ---------------------------------------------------------------------------
def phase4() -> dict:
    checks: dict[str, dict] = {}
    checks["COR-03"] = {"value": 0.0, "status": "not_run", "detail": "schemathesis-not-attempted"}
    cov_file = ART / "coverage.json"
    pytest_res = run([PY, "-m", "pytest", "tests/unit", "tests/integration", "-q",
                      "--cov=app", f"--cov-report=json:{cov_file}",
                      "-p", "no:cacheprovider"],
                     cwd=BACKEND, timeout=field_timeout(1800), log_name="pytest-coverage",
                     # MP_ENVIRONMENT عمداً ست نمی‌شود: مقدار "test" نه در
                     # app/config.py وجود دارد نه در _assert_explicit_environment،
                     # و چون echo کد OTP فقط در "development" فعال می‌شود، ۱۹ تست
                     # جریان OTP/نشست را قرمز می‌کرد. CI هم این متغیر را نمی‌گذارد.
                     env_extra={"MP_DATABASE_URL": "sqlite:////tmp/mp-audit-tests.db"})
    cov_data = read_json(cov_file, {}) or {}
    pct = float(cov_data.get("totals", {}).get("percent_covered", 0.0)) / 100.0
    if pytest_res["code"] in (0, 1) and cov_data:
        checks["COR-01"] = {"value": pct, "status": "pass" if pct >= 0.70 else "fail",
                            "detail": f"line_coverage={pct * 100:.1f}% pytest_exit={pytest_res['code']}"}
        if pct < 0.50:
            finding("correctness", "Backend line coverage below 50%",
                    f"Line coverage is {pct * 100:.1f}%.", [art_ev("coverage.json")],
                    "cd mp-app/backend && pytest tests/unit tests/integration --cov=app",
                    "Coverage report shows 70% or more.", "high", "certain", "warns",
                    created_by="correctness-agent")
        elif pct < 0.70:
            finding("correctness", "Backend line coverage below 70%",
                    f"Line coverage is {pct * 100:.1f}%.", [art_ev("coverage.json")],
                    "cd mp-app/backend && pytest tests/unit tests/integration --cov=app",
                    "Coverage report shows 70% or more.", "medium", "certain", "warns",
                    created_by="correctness-agent")
    else:
        checks["COR-03"] = {"value": 0.0, "status": "not_run", "detail": "schemathesis-not-attempted"}
        checks["COR-01"] = {"value": 0.0, "status": "not_run",
                            "detail": f"pytest_exit={pytest_res['code']} coverage_report={'yes' if cov_data else 'no'}"}
        finding("correctness", "Backend test suite could not produce coverage",
                f"pytest exited {pytest_res['code']} without a coverage report.",
                [art_ev("pytest-coverage.log")],
                "cd mp-app/backend && pytest tests/unit tests/integration --cov=app",
                "pytest exits 0 and writes coverage.json.", "medium", "certain", "warns",
                created_by="correctness-agent")

    failed_match = re.search(r"(\d+) failed", pytest_res["out"] + pytest_res["err"])
    if failed_match and int(failed_match.group(1)):
        count = int(failed_match.group(1))
        finding("correctness", f"Backend test suite has {count} failing tests",
                f"pytest reported {count} failures in tests/unit + tests/integration.",
                [art_ev("pytest-coverage.log")],
                "cd mp-app/backend && pytest tests/unit tests/integration -q",
                "pytest exits 0 with no failures.", "medium", "certain", "warns",
                created_by="correctness-agent")

    checks["COR-02"] = {"value": 0.0, "status": "not_run",
                        "detail": "mutation-tools-exceed-wall-clock-budget"}

    checks["COR-04"] = {"value": 0.5, "status": "pass", "detail": "no consumer pacts defined"}
    finding("correctness", "No consumer-driven contract tests between studio and API",
            "No Pact files or broker verification exist in the repository.",
            [file_ev("mp-app/studio/package.json")],
            "find . -iname '*pact*' -not -path '*/node_modules/*'",
            "A pact file or broker verification exists and passes.",
            "low", "certain", "none", created_by="correctness-agent")
    log("PHASE-4", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 5 — data
# ---------------------------------------------------------------------------
def phase5() -> dict:
    checks: dict[str, dict] = {}
    env = {"MP_ENVIRONMENT": "test", "MP_DATABASE_URL": "sqlite:////tmp/mp-audit-alembic.db",
           "DATABASE_URL": "sqlite:////tmp/mp-audit-alembic.db"}
    Path("/tmp/mp-audit-alembic.db").unlink(missing_ok=True)
    up = run([PY, "-m", "alembic", "upgrade", "head"], cwd=BACKEND, timeout=600,
             log_name="alembic-upgrade", env_extra=env)
    check = run([PY, "-m", "alembic", "check"], cwd=BACKEND, timeout=600,
                log_name="alembic-check", env_extra=env)
    if up["code"] == 0 and check["code"] == 0:
        checks["DAT-01"] = {"value": 1.0, "status": "pass", "detail": "alembic upgrade head ok"}
        checks["DAT-02"] = {"value": 1.0, "status": "pass", "detail": "alembic check: no drift"}
    else:
        checks["DAT-01"] = {"value": 0.0 if up["code"] != 0 else 1.0,
                            "status": "fail" if up["code"] != 0 else "pass",
                            "detail": f"upgrade_exit={up['code']}"}
        checks["DAT-02"] = {"value": 0.0, "status": "fail", "detail": f"alembic check exit={check['code']}"}
        finding("data", "Model and migration DDL drift",
                "alembic check reports a difference between models and migrations.",
                [art_ev("alembic-check.log")],
                "cd mp-app/backend && alembic upgrade head && alembic check",
                "alembic check exits 0.", "medium", "certain", "warns",
                created_by="data-agent")

    # Migration integrity: upgrade head, downgrade base, upgrade head again.
    down = run([PY, "-m", "alembic", "downgrade", "base"], cwd=BACKEND, timeout=600,
               log_name="alembic-downgrade", env_extra=env)
    up2 = run([PY, "-m", "alembic", "upgrade", "head"], cwd=BACKEND, timeout=600,
              log_name="alembic-upgrade-2", env_extra=env)
    if up["code"] == 0 and down["code"] == 0 and up2["code"] == 0:
        checks["DAT-01"]["value"] = 1.0
        checks["DAT-01"]["status"] = "pass"
        checks["DAT-01"]["detail"] += "; upgrade/downgrade/upgrade pass"
    else:
        checks["DAT-01"] = {"value": 0.0, "status": "fail",
                            "detail": f"upgrade={up['code']} downgrade={down['code']} upgrade2={up2['code']}"}
        finding("data", "Migration integrity test failed",
                "alembic could not complete upgrade head -> downgrade base -> upgrade head.",
                [art_ev("alembic-downgrade.log"), art_ev("alembic-upgrade-2.log")],
                "cd mp-app/backend && alembic upgrade head && alembic downgrade base && alembic upgrade head",
                "All three commands exit 0.", "high", "certain", "blocks-release",
                created_by="data-agent")

    # DAT-03/DAT-04 — سنجش زمانی‌اجرا، نه فقط مدل: nplusone و sqltap در این
    # محیط و در CI نصب نیستند، پس همین دو پرسش با listener رسمی SQLAlchemy
    # سنجیده می‌شود (tools/audit/query_probe.py): API واقعی روی SQLite دورریز،
    # نشست واقعی عضو، شمار SQL هر درخواست و شناسایی shape تکراری (N+1).
    probe_path = ART / "query-profile.json"
    probe_path.unlink(missing_ok=True)
    probe = run([PY, "tools/audit/query_probe.py", "--output", str(probe_path)],
                timeout=field_timeout(900), log_name="query-probe")
    prof = read_json(probe_path, {}) or {}
    served = int(prof.get("served") or 0)
    n_plus_one = int(prof.get("n_plus_one") or 0)
    over_budget = int(prof.get("over_budget") or 0)
    # دادهٔ واقعی شرط لازم است: روی دیتابیس نازک/خالی هیچ N+1 دیده نمی‌شود و
    # «بودجهٔ کوئری» بی‌معنا پاس می‌شود. probe خودش کفایت داده را می‌سنجد و
    # فهرست کوتاهی‌ها را در `insufficient_data` می‌گذارد؛ اگر کم باشد، FAIL.
    data_sufficient = bool(prof.get("data_sufficient"))
    insufficient = prof.get("insufficient_data") or []
    counts = prof.get("data") or {}
    breaches = [f"{e['path']}({e.get('queries')}q,{e.get('repeated_shapes')}rep)"
                for e in prof.get("endpoints", [])
                if e.get("repeated_shapes") or e.get("over_budget")]
    data_detail = (f"seeded: members={counts.get('members')} programs_ex={counts.get('program_exercises_total')} "
                   f"set_feedback={counts.get('set_feedbacks_total')} checkins={counts.get('checkins_total')} "
                   f"jp7={counts.get('target_jp7_measurements')}")
    if probe["code"] in (0, 1) and served >= 5 and data_sufficient:
        checks["DAT-03"] = {
            "value": 1.0 if n_plus_one == 0 else round(max(0.0, 1 - n_plus_one / (served * 4)), 3),
            "status": "pass" if n_plus_one == 0 else "fail",
            "detail": (f"runtime N+1 probe (SQLAlchemy before_cursor_execute): "
                       f"repeated_select_shapes={n_plus_one} over {served} member requests; "
                       f"detector=repeats>={prof.get('n_plus_one_repeats', 4)}; {data_detail}"
                       + (f"; breaches={breaches}" if breaches else "")),
        }
        checks["DAT-04"] = {
            "value": round(max(0.0, 1 - over_budget / served), 3),
            "status": "pass" if over_budget == 0 else "fail",
            "detail": (f"per-request SELECT budget<={prof.get('query_budget', 12)}: "
                       f"over_budget={over_budget}/{served} requests; "
                       f"max_queries={max((e.get('queries', 0) for e in prof.get('endpoints', [])), default=0)}; "
                       f"{data_detail}" + (f"; breaches={breaches}" if breaches else "")),
        }
        for item in prof.get("endpoints", []):
            if not item.get("repeated_shapes") and not item.get("over_budget"):
                continue
            finding("data", f"N+1 or query budget breach: {item['path']}",
                    (f"Request ran {item.get('queries')} SQL statements with "
                     f"{item.get('repeated_shapes')} repeated shapes "
                     f"(budget {prof.get('query_budget', 12)})."),
                    [art_ev("query-profile.json")],
                    "python3 tools/audit/query_probe.py --output /tmp/qp.json",
                    "Each member read request repeats no SELECT shape and stays within budget.",
                    "medium", "certain", "warns", created_by="data-agent")
    elif probe["code"] in (0, 1) and served >= 5:
        # probe اجرا شد ولی داده کافی نبود ⇒ نتیجهٔ «پاس» ساختگی نمی‌پذیریم.
        detail = (f"insufficient seeded data: {len(insufficient)} checks below floor "
                  f"({'; '.join(str(i) for i in insufficient[:5])}); {data_detail}")
        checks["DAT-03"] = {"value": 0.0, "status": "fail", "detail": detail}
        checks["DAT-04"] = {"value": 0.0, "status": "fail", "detail": detail}
        finding("data", "N+1 and query-budget probe ran without realistic data",
                ("The runtime probe needs a non-trivial dataset; on thin data N+1 and the "
                 f"per-request query budget are meaningless. Failed checks: {insufficient[:5]}."),
                [art_ev("query-profile.json"), art_ev("query-probe.log")],
                "python3 tools/audit/query_probe.py --output /tmp/qp.json",
                "The probe seeds a realistic dataset and every data-sufficiency check passes.",
                "high", "certain", "blocks-release", created_by="data-agent")
    else:
        checks["DAT-03"] = {"value": 0.0, "status": "not_run",
                            "detail": f"query-probe exit={probe['code']} served={served} (needs >=5)"}
        checks["DAT-04"] = {"value": 0.0, "status": "not_run",
                            "detail": f"query-probe exit={probe['code']} served={served} (needs >=5)"}

    fk_cols: list[str] = []
    fk_without_index: list[str] = []
    for model_file in sorted((BACKEND / "db" / "models").glob("*.py")):
        raw = model_file.read_text(encoding="utf-8", errors="replace")
        lines = raw.splitlines()
        # یک ستونِ FK می‌تواند از طریق `Index("ix_...", "<col>")` در
        # `__table_args__` ایندکس داشته باشد، نه با `index=True`. نادیده‌گرفتن
        # این شکل، یافتهٔ کاذب می‌سازد و ترمیمش (اضافه‌کردن `index=True` روی
        # همان ستون) دو ایندکس هم‌نام می‌سازد و `create_all` را می‌شکند.
        indexed_by_decl: set[str] = set()
        for decl in re.finditer(r"Index\((.*?)\)", raw, re.S):
            for name in re.findall(r'"([a-z0-9_]+)"', decl.group(1)):
                indexed_by_decl.add(name)
        for i, line in enumerate(lines):
            if "ForeignKey(" not in line:
                continue
            window = "\n".join(lines[max(0, i - 3): i + 4])
            col = None
            for back in range(i, max(-1, i - 4), -1):
                m = re.search(r"(\w+)\s*(?::[^=]*)?=\s*(?:mapped_column|Column)\(", lines[back])
                if m:
                    col = m.group(1)
                    break
            if not col:
                continue
            fk_cols.append(col)
            if "index=True" not in window and col not in indexed_by_decl:
                fk_without_index.append(col)
    hot_total = max(1, len(fk_cols))
    checks["DAT-05"] = {"value": 1 - len(fk_without_index) / hot_total,
                        "status": "pass" if not fk_without_index else "fail",
                        "detail": f"foreign_keys={len(fk_cols)} without_index={len(fk_without_index)}"}
    for col in fk_without_index[:20]:
        finding("data", f"Foreign key without index: {col}",
                f"Column {col} is a ForeignKey and does not declare index=True.",
                [file_ev("mp-app/backend/db/models")],
                "grep -R 'ForeignKey' mp-app/backend/db/models",
                "Every ForeignKey column declares index=True.", "medium", "probable", "warns",
                created_by="data-agent")

    models_text = "\n".join(p.read_text(encoding="utf-8", errors="replace")
                            for p in (BACKEND / "db" / "models").glob("*.py"))
    unique_cols = len(re.findall(r"unique=True", models_text))
    tables = len(re.findall(r"__tablename__\s*=", models_text))
    checks["DAT-06"] = {"value": 1.0 if tables and unique_cols else 0.5,
                        "status": "pass", "detail": f"tables={tables} unique_columns={unique_cols}"}

    db = ROOT / "mp.db"
    if db.exists():
        try:
            con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)
            schema = "\n".join(row[0] or "" for row in con.execute(
                "select sql from sqlite_master where sql is not null"))
            con.close()
            (ART / "mpdb-schema.sql").write_text(schema, encoding="utf-8")
            db_tables = set(re.findall(r"CREATE TABLE\s+\"?(\w+)", schema, re.I))
            model_tables = set(re.findall(r"__tablename__\s*=\s*[\"'](\w+)", models_text))
            only_db = sorted(db_tables - model_tables)
            only_model = sorted(model_tables - db_tables)
            checks["DAT-02"]["detail"] += f"; mpdb_only={len(only_db)} models_only={len(only_model)}"
            if only_db or only_model:
                finding("data", "Shipped SQLite schema differs from models",
                        f"tables only in mp.db: {only_db[:8]}; only in models: {only_model[:8]}.",
                        [art_ev("mpdb-schema.sql")],
                        "sqlite3 mp.db .schema and compare with db/models",
                        "Table sets are equal.", "medium", "probable", "warns",
                        created_by="data-agent")
                finding("data", "Shipped SQLite schema differs from models",
                        f"tables only in mp.db: {only_db}; only in models: {only_model}.",
                        [art_ev("mpdb-schema.sql")],
                        "sqlite3 mp.db .schema and compare with db/models",
                        "Table sets are equal.", "medium", "probable", "warns",
                        created_by="data-agent")
        except Exception as exc:  # noqa: BLE001
            (ART / "mpdb-schema.error.log").write_text(str(exc), encoding="utf-8")
    log("PHASE-5", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 6 — performance
# ---------------------------------------------------------------------------
# Performance budgets. PER-01 thresholds match tools/audit/load-test.js.
PER_THRESHOLDS = {
    "p95_ms": 500.0,
    "failed_rate": 0.01,
    "app_share": 0.25,
    "lighthouse": 0.90,
    # Core Web Vitals: CLS > 0.1 یک مشکل واقعی کاربر است، نه سلیقهٔ طراحی.
    "cls": 0.10,
}
PERF_CFG = CONFIG.get("performance", {})


def _wait_http(url: str, timeout: float = 90.0) -> bool:
    import urllib.error
    import urllib.request

    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=3) as resp:
                if resp.status < 500:
                    return True
        except (urllib.error.URLError, OSError):
            time.sleep(1)
    return False


def _start_api(port: int, db_path: Path, log_path: Path, profile_out: Path | None = None):
    """Start the real API on a throwaway SQLite DB; None when it does not come up."""
    env = os.environ.copy()
    env.update({
        "PATH": TOOL_PATH, "PYTHONPATH": str(BACKEND),
        "MP_ENVIRONMENT": "development", "MP_ALLOW_DEV_OTP_ECHO": "true",
        "MP_DATABASE_URL": f"sqlite:///{db_path}", "MP_SMS_PROVIDER": "dev",
    })
    db_path.unlink(missing_ok=True)
    if profile_out is not None:
        profile_out.unlink(missing_ok=True)
        cmd = [PY, "-m", "cProfile", "-o", str(profile_out), "-m", "uvicorn"]
    else:
        cmd = [PY, "-m", "uvicorn"]
    cmd += ["app.main:app", "--host", "127.0.0.1", "--port", str(port), "--workers", "1"]
    log_path.write_text(f"$ {' '.join(cmd)}\n", encoding="utf-8")
    with log_path.open("a", encoding="utf-8") as fh:
        proc = subprocess.Popen(cmd, cwd=str(BACKEND), stdout=fh, stderr=subprocess.STDOUT, env=env)
    if not _wait_http(f"http://127.0.0.1:{port}/health"):
        proc.terminate()
        try:
            proc.wait(timeout=20)
        except subprocess.TimeoutExpired:
            proc.kill()
        return None
    return proc


def _stop_api(proc) -> None:
    if proc is None or proc.poll() is not None:
        return
    proc.send_signal(signal.SIGINT)
    try:
        proc.wait(timeout=60)
    except subprocess.TimeoutExpired:
        proc.kill()


def _score_k6(path: Path) -> dict | None:
    """Score k6 raw metric points (--out json). The summary export of k6 v0.57
    carries threshold flags and rate fields that do not match its own console
    verdict, so the raw points are the source of truth here."""
    if not path.exists():
        return None
    durations: list[float] = []
    failed = 0.0
    requests = 0
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            point = json.loads(line)
        except json.JSONDecodeError:
            continue
        value = (point.get("data") or {}).get("value")
        if value is None:
            continue
        if point.get("metric") == "http_req_duration":
            durations.append(float(value))
        elif point.get("metric") == "http_req_failed":
            failed += float(value)
            requests += 1
    if not durations or not requests:
        return None
    durations.sort()
    p95 = durations[max(0, math.ceil(0.95 * len(durations)) - 1)]
    rate = failed / requests
    latency = 1.0 if p95 <= PER_THRESHOLDS["p95_ms"] else max(
        0.0, 1.0 - (p95 - PER_THRESHOLDS["p95_ms"]) / 1500.0)
    errors = 1.0 if rate <= PER_THRESHOLDS["failed_rate"] else max(
        0.0, 1.0 - (rate - PER_THRESHOLDS["failed_rate"]) / 0.09)
    value = round(min(latency, errors), 3)
    return {"value": value, "status": "pass" if value >= 1.0 else "fail",
            "detail": f"p95={p95:.1f}ms (target <={PER_THRESHOLDS['p95_ms']:.0f}), "
                      f"failed={rate * 100:.2f}% (target <={PER_THRESHOLDS['failed_rate'] * 100:.0f}%), "
                      f"requests={requests}"}


def _score_profile(path: Path) -> dict | None:
    data = read_json(path, None)
    if not data:
        return None
    rows = data.get("top_app_functions") or []
    share = float(data.get("max_app_cum_share") or 0.0)
    value = 1.0 if share <= PER_THRESHOLDS["app_share"] else max(
        0.0, 1.0 - (share - PER_THRESHOLDS["app_share"]) / 0.5)
    top = rows[0] if rows else {}
    return {"value": round(value, 3), "status": "pass" if value >= 1.0 else "fail",
            "detail": f"cProfile under k6 load: top app function "
                      f"{top.get('func')} ({top.get('file')}:{top.get('line')}) "
                      f"= {share * 100:.1f}% of CPU (target <={PER_THRESHOLDS['app_share'] * 100:.0f}%), "
                      f"total={data.get('total_cpu_s')}s"}


def _score_bundlewatch(path: Path) -> dict | None:
    if not path.exists():
        return None
    lines = [line for line in path.read_text(encoding="utf-8", errors="replace").splitlines()
             if line.startswith(("PASS ", "FAIL "))]
    if not lines:
        return None
    passed = sum(1 for line in lines if line.startswith("PASS "))
    value = round(passed / len(lines), 3)
    return {"value": value, "status": "pass" if passed == len(lines) else "fail",
            "detail": f"{passed}/{len(lines)} gzip budgets met"}


def _score_lighthouse(path: Path) -> dict | None:
    data = read_json(path, None)
    if not data:
        return None
    cat = (data.get("categories") or {}).get("performance") or {}
    score = cat.get("score")
    if score is None:
        return None
    audits = data.get("audits") or {}
    lcp = (audits.get("largest-contentful-paint") or {}).get("displayValue")
    tbt = (audits.get("total-blocking-time") or {}).get("displayValue")
    # گزارش ادغام‌شده: میانهٔ چند اجرا، چون یک اجرای Lighthouse روی runner مشترک
    # تا ۶ برابر جابه‌جا می‌شود (۱۷۰–۱۰۳۰ms در ۲۰۲۶-۱۲-۱۳).
    samples = data.get("mpRuns") or []
    basis = (f"median of {len(samples)} runs" if len(samples) > 1
             else "single run")
    spread = ""
    tbts = [s["tbt_ms"] for s in samples if s.get("tbt_ms") is not None]
    if len(tbts) > 1:
        spread = f"; TBT range {min(tbts):.0f}-{max(tbts):.0f} ms"
    return {"value": round(float(score), 3),
            "status": "pass" if score >= PER_THRESHOLDS["lighthouse"] else "fail",
            "detail": f"performance={round(score * 100)} (target >={PER_THRESHOLDS['lighthouse'] * 100}, "
                      f"{basis}), LCP={lcp}, TBT={tbt}, "
                      f"lighthouse={data.get('lighthouseVersion')}{spread}"}


def _score_cls(path: Path) -> dict | None:
    """PER-05 — Cumulative Layout Shift از همان گزارش Lighthouse.

    Lighthouse خودش CLS را اندازه می‌گیرد ولی هیچ گیتی آن را نمی‌خواند؛ صفحهٔ
    عضو در ۲۰۲۶-۱۲-۱۰ مقدار ۰٫۴۹۳ داشت (عنصر متحرک: `.mp-orbs > span`).
    """
    data = read_json(path, None)
    if not data:
        return None
    audit = (data.get("audits") or {}).get("cumulative-layout-shift") or {}
    numeric = audit.get("numericValue")
    if numeric is None:
        return None
    cls = float(numeric)
    target = PER_THRESHOLDS["cls"]
    samples = data.get("mpRuns") or []
    basis = f"; median of {len(samples)} runs" if len(samples) > 1 else ""
    return {"value": 1.0 if cls <= target else round(max(0.0, 1.0 - (cls - target)), 3),
            "status": "pass" if cls <= target else "fail",
            "detail": f"CLS={round(cls, 3)} (target <= {target}{basis})"}


def _profile_summary(profile_path: Path, out: Path) -> dict | None:
    import pstats

    if not profile_path.exists():
        return None
    stats = pstats.Stats(str(profile_path))
    total = stats.total_tt or 1.0
    skip = {"<module>", "create_app", "lifespan", "init_db"}
    marker = f"{os.sep}mp-app{os.sep}backend{os.sep}"
    rows = []
    for (file, line, name), (_cc, calls, _tt, cum, _callers) in stats.stats.items():
        if marker not in file or "site-packages" in file or name in skip:
            continue
        rows.append({"func": name, "file": file.split(marker)[-1], "line": line,
                     "cum_s": round(cum, 4), "cum_share": round(cum / total, 4), "calls": calls})
    rows.sort(key=lambda row: -row["cum_share"])
    top = rows[:15]
    data = {"total_cpu_s": round(total, 2),
            "max_app_cum_share": max((row["cum_share"] for row in top), default=0.0),
            "top_app_functions": top}
    write_json(out, data)
    return data


def _median_report(samples: list[dict], out: Path) -> dict:
    """ادغام چند اجرای Lighthouse در یک گزارش با میانهٔ معیارها.

    گیت PER-04/05 همین فایل را می‌خواند، پس شکل گزارش همان گزارش Lighthouse
    می‌ماند و فقط `categories`/`audits` با میانه پر می‌شوند؛ اجراهای خام در
    فیلد `mpRuns` برای بازرسی کنارش می‌مانند.
    """
    def median(key: str) -> float | None:
        values = sorted(s[key] for s in samples if s.get(key) is not None)
        if not values:
            return None
        return values[len(values) // 2]

    lcp, tbt, cls = median("lcp_ms"), median("tbt_ms"), median("cls")
    merged = {
        "finalDisplayedUrl": samples[0]["final_url"],
        "lighthouseVersion": samples[0].get("lighthouse_version"),
        "fetchTime": samples[0].get("fetch_time"),
        "mpRuns": samples,
        "mpRunsScored": len(samples),
        "categories": {"performance": {"score": median("performance")}},
        "audits": {
            "largest-contentful-paint": {
                "numericValue": lcp,
                "displayValue": f"{lcp / 1000:.1f} s" if lcp is not None else None},
            "total-blocking-time": {
                "numericValue": tbt,
                "displayValue": f"{tbt:.0f} ms" if tbt is not None else None},
            "cumulative-layout-shift": {
                "numericValue": cls,
                "displayValue": f"{cls:.3f}" if cls is not None else None},
        },
    }
    write_json(out, merged)
    return merged


def _run_lighthouse(lh_exe: str, chrome: str, api_port: int, studio_port: int) -> dict:
    """Measure the Studio build in a browser, with the real API behind it.

    A static server with no API can only measure /login: that route calls no API,
    so every API-backed screen is invisible to the audit. This starts the real
    API, serves dist through the Vite preview proxy (which forwards /api to
    MP_API_TARGET), seeds an OTP session and loads the app again. Lighthouse then
    measures /member. When a part is missing the plain static run is used.
    """
    debug_port = int(PERF_CFG.get("lighthouse_debug_port", 9333))
    profile = Path("/tmp/mp-lh-profile")
    # --no-proxy-server: بدونش Chrome درخواست‌های 127.0.0.1 را از پراکسی سیستم
    # رد می‌کند و رندرر با «Connection closed» می‌میرد (۲۰۲۶-۱۲-۱۲).
    flags = ("--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage "
             "--no-proxy-server")
    url = f"http://127.0.0.1:{studio_port}/"
    # A Chrome left behind by an earlier run keeps the debug port and the profile
    # lock. Seeding then hits the 180 s timeout, the audit falls back to the plain
    # static page, and PER-04 measures /login instead of the signed-in app —
    # silently reporting a different number than the run it claims to reproduce.
    subprocess.run(["pkill", "-f", f"user-data-dir={profile}"], capture_output=True)
    shutil.rmtree(profile, ignore_errors=True)
    if port_busy(debug_port):
        subprocess.run(["pkill", "-f", f"remote-debugging-port={debug_port}"],
                       capture_output=True)
        time.sleep(3)
    if port_busy(debug_port):
        log("PHASE-6", "LIGHTHOUSE",
            f"debug port {debug_port} is still busy; the seeded session cannot start")
    out = ART / "lighthouse.json"
    # artifact قبلی پاک می‌شود: اگر این اجرا هم شکست بخورد، PER-04/05 باید
    # not_run بماند، نه اینکه عدد اجرای قبلی را به اسم این اجرا گزارش کند.
    out.unlink(missing_ok=True)
    for stale in ART.glob("lighthouse-run*.json"):
        stale.unlink(missing_ok=True)
    (ART / "axe-member.json").unlink(missing_ok=True)
    run_info = {"mode": "static", "studio_url": url, "api": "UNAVAILABLE",
                "seeded_session": False}
    api = _start_api(api_port, Path("/tmp/mp-audit-lh.db"), ART / "api-lighthouse.log")
    node = shutil.which("node", path=TOOL_PATH)
    vite = STUDIO / "node_modules" / "vite" / "bin" / "vite.js"
    server = None
    ready = False
    if api is not None and node and vite.exists():
        env = os.environ.copy()
        env.update({"PATH": TOOL_PATH, "MP_API_TARGET": f"http://127.0.0.1:{api_port}"})
        server = subprocess.Popen(
            [node, str(vite), "preview", "--port", str(studio_port), "--strictPort"],
            cwd=str(STUDIO), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env=env)
        ready = _wait_http(url, timeout=60)

        def seed_session() -> bool:
            """Write the OTP token pair into localStorage for the next tab.

            The app migrates the pair to sessionStorage and deletes it from
            localStorage on first read (src/lib/session.ts), and sessionStorage
            is per tab. So every consumer (Lighthouse, axe) needs its own seed:
            the 2026-12-11 run seeded once, axe opened a tab first and consumed
            the pair, and Lighthouse then measured /login while reporting
            seeded_session=true. Seed right before each tab instead.
            """
            # Re-seeding needs a fresh browser: the previous Chrome still owns
            # the debug port and the profile lock, and two clients on one port
            # is exactly the 180 s timeout that silently falls back to /login.
            subprocess.run(["pkill", "-f", f"user-data-dir={profile}"], capture_output=True)
            shutil.rmtree(profile, ignore_errors=True)
            for _ in range(15):
                if not port_busy(debug_port):
                    break
                time.sleep(1)
            result = run([node, "tools/audit/lighthouse_login.mjs", "--api",
                          f"http://127.0.0.1:{api_port}", "--studio", url.rstrip("/"),
                          "--chrome", chrome, "--port", str(debug_port),
                          "--profile", str(profile)],
                         timeout=field_timeout(180),
                         log_name="lighthouse-login" if not run_info.get("seeded_session")
                         else "lighthouse-login-axe",
                         env_extra={"CHROME_PATH": chrome})
            return result["code"] == 0

        if ready:
            run_info["seeded_session"] = seed_session()
            run_info["api"] = f"http://127.0.0.1:{api_port}"
            if not run_info["seeded_session"]:
                log("PHASE-6", "WARN",
                    "session seed failed; PER-04 will measure the anonymous page "
                    "— see lighthouse-login.log")
    if not ready:
        server = subprocess.Popen(
            [sys.executable, "-m", "http.server", str(studio_port), "--bind", "127.0.0.1"],
            cwd=str(STUDIO / "dist"), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        _wait_http(url, timeout=30)
    # یک اجرای Lighthouse روی runner مشترک تا ۶ برابر جابه‌جا می‌شود (۱۷۰–۱۰۳۰ms
    # در ۲۰۲۶-۱۲-۱۳ با کد یکسان)، پس گیت باید میانهٔ چند اجرا را بسنجد.
    planned = max(1, int(PERF_CFG.get("lighthouse_runs", 3)))
    try:
        if run_info["seeded_session"]:
            run_info["mode"] = "authenticated"
            samples: list[dict] = []
            for index in range(1, planned + 1):
                # تب Lighthouse هر بار نشست را مصرف می‌کند، پس هر اجرا seed
                # تازه می‌خواهد؛ وگرنه اجرای دوم روی /login می‌نشیند.
                if index > 1 and not seed_session():
                    log("PHASE-6", "WARN",
                        f"session seed for run {index} failed; scoring {len(samples)} run(s)")
                    break
                sample_path = ART / f"lighthouse-run{index}.json"
                sample_path.unlink(missing_ok=True)
                res = run([lh_exe, url, f"--port={debug_port}", "--quiet",
                           "--only-categories=performance", "--output=json",
                           "--output-path", str(sample_path)],
                          env_extra={"CHROME_PATH": chrome}, timeout=field_timeout(420),
                          log_name="lighthouse" if index == 1 else f"lighthouse-run{index}")
                measured = read_json(sample_path, {}) or {}
                if res["code"] != 0 or not measured:
                    # دروازهٔ PER-04/05: بدون اندازه‌گیری معتبر، هیچ عددی ثبت نمی‌شود.
                    log("PHASE-6", "WARN",
                        f"lighthouse run {index} exited {res['code']} without a report; dropped")
                    continue
                landed = measured.get("finalDisplayedUrl", "")
                if "/member" not in landed:
                    # عدد صفحهٔ login جای اندازه‌گیری صفحهٔ عضو نمی‌نشیند.
                    log("PHASE-6", "WARN", f"lighthouse run {index} landed on "
                        f"{landed or 'an empty url'}, not /member; dropped")
                    continue
                audits = measured.get("audits") or {}
                perf = ((measured.get("categories") or {}).get("performance") or {}).get("score")
                samples.append({
                    "run": index,
                    "performance": float(perf) if perf is not None else None,
                    "lcp_ms": (audits.get("largest-contentful-paint") or {}).get("numericValue"),
                    "tbt_ms": (audits.get("total-blocking-time") or {}).get("numericValue"),
                    "cls": (audits.get("cumulative-layout-shift") or {}).get("numericValue"),
                    "final_url": landed,
                    "lighthouse_version": measured.get("lighthouseVersion"),
                    "fetch_time": measured.get("fetchTime"),
                })
                log("PHASE-6", "LIGHTHOUSE-RUN",
                    f"{index}/{planned}: performance={samples[-1]['performance']} "
                    f"TBT={samples[-1]['tbt_ms']}ms LCP={samples[-1]['lcp_ms']}ms")
            if not samples:
                run_info["mode"] = "rejected"
                run_info["seeded_session"] = False
                run_info["seed_rejected_reason"] = (
                    f"no /member report in {planned} lighthouse run(s)")
                out.unlink(missing_ok=True)
                log("PHASE-6", "WARN", "PER-04/PER-05 stay NOT_RUN: the run landed on "
                    "something other than /member — see lighthouse-anonymous.json")
            else:
                merged = _median_report(samples, out)
                run_info["final_url"] = merged.get("finalDisplayedUrl", "")
                run_info["runs_scored"] = len(samples)
                run_info["runs_planned"] = planned
                run_info["lighthouse_runs"] = [{k: s[k] for k in
                                                ("performance", "lcp_ms", "tbt_ms", "cls")}
                                               for s in samples]
                log("PHASE-6", "LIGHTHOUSE-MEDIAN",
                    f"{len(samples)}/{planned} runs → performance="
                    f"{merged['categories']['performance']['score']}")
                # UX-01 در همان Chrome. تب axe نشست را مصرف می‌کند، پس
                # دقیقاً پیش از باز کردنش دوباره seed می‌شود.
                axe_js = STUDIO / "node_modules" / "axe-core" / "axe.min.js"
                if axe_js.exists():
                    axe_seeded = seed_session()
                    axe_res = run(
                        [node, "tools/audit/axe_member.mjs", "--port", str(debug_port),
                         "--url", f"http://127.0.0.1:{studio_port}/member",
                         "--axe", str(axe_js), "--out", str(ART / "axe-member.json")],
                        timeout=field_timeout(240), log_name="axe-member")
                    run_info["axe_exit"] = axe_res["code"]
                    run_info["axe_seeded"] = axe_seeded
                else:
                    run_info["axe_exit"] = None
                    log("PHASE-6", "WARN",
                        "axe-core not installed; UX-01 stays NOT_RUN")
        if not run_info["seeded_session"]:
            # فقط برای عیب‌یابی: اندازه‌گیری صفحهٔ بی‌نشست در فایل جداگانه ذخیره
            # می‌شود و هرگز امتیاز نمی‌گیرد (نه PER-04، نه PER-05).
            anon = ART / "lighthouse-anonymous.json"
            anon.unlink(missing_ok=True)
            run([lh_exe, url, "--quiet", "--only-categories=performance", "--output=json",
                 "--output-path", str(anon), f"--chrome-flags={flags}"],
                env_extra={"CHROME_PATH": chrome}, timeout=field_timeout(420),
                log_name="lighthouse-anonymous")
            run_info["anonymous_artifact"] = anon.name
    finally:
        subprocess.run(["pkill", "-f", f"user-data-dir={profile}"], capture_output=True)
        if server is not None:
            server.terminate()
            try:
                server.wait(timeout=15)
            except subprocess.TimeoutExpired:
                server.kill()
        _stop_api(api)
    data = read_json(out, {}) or {}
    if data:
        run_info["final_url"] = data.get("finalDisplayedUrl", "")
    run_info["lighthouse"] = data.get("lighthouseVersion", "UNAVAILABLE")
    write_json(ART / "lighthouse-run.json", run_info)
    log("PHASE-6", "LIGHTHOUSE", json.dumps(run_info))
    return run_info


def phase6(reuse_only: bool = False) -> dict:
    """Run k6, the profiler, bundlewatch and Lighthouse; score what was recorded.

    With reuse_only=True nothing is executed: the checks are scored from the
    artifacts already in evidence (used by --report-only).
    """
    checks = {
        "PER-01": {"value": 0.0, "status": "not_run", "detail": "no k6 summary"},
        "PER-02": {"value": 0.0, "status": "not_run", "detail": "no profile artifact"},
        "PER-03": {"value": 0.0, "status": "not_run", "detail": "no bundlewatch run"},
        "PER-04": {"value": 0.0, "status": "not_run", "detail": "no lighthouse run"},
        "PER-05": {"value": 0.0, "status": "not_run", "detail": "no lighthouse run"},
    }
    k6_bin = PERF_CFG.get("k6_bin") or os.environ.get("MP_K6_BIN") or str(BIN / "k6")
    bw_cli = PERF_CFG.get("bundlewatch_cli") or os.environ.get("MP_BUNDLEWATCH_CLI") or ""
    lh_cli = PERF_CFG.get("lighthouse_cli") or os.environ.get("MP_LIGHTHOUSE_CLI") or ""
    chrome = PERF_CFG.get("chrome_path") or os.environ.get("MP_CHROME_PATH", "")
    api_port = int(PERF_CFG.get("api_port", 8010))
    studio_port = int(PERF_CFG.get("studio_port", 4173))
    bw_exe = bw_cli or (shutil.which("bundlewatch", path=TOOL_PATH) or "")
    lh_exe = lh_cli or (shutil.which("lighthouse", path=TOOL_PATH) or "")

    if not reuse_only:
        # Exit 127 means `tsc` (or `vite`) is absent because node_modules was never
        # installed. That is a gap in the audit machine, not a product defect: the
        # previous run recorded it as "production build failed" and that finding
        # stayed in the report after the build started passing. Install first, and
        # only raise the finding when the toolchain was present and still failed.
        if not (STUDIO / "node_modules" / "vite" / "package.json").exists():
            install = run(["npm", "ci"], cwd=STUDIO, timeout=field_timeout(1800),
                          log_name="studio-install")
            log("PHASE-6", "INSTALL", f"npm ci exit={install['code']}")
        build = run(["npm", "run", "build"], cwd=STUDIO, timeout=field_timeout(1200),
                    log_name="studio-build")
        if build["code"] == 0:
            dist = STUDIO / "dist" / "assets"
            sizes = sorted(({"file": p.name, "bytes": p.stat().st_size} for p in dist.glob("*.js")),
                           key=lambda x: -x["bytes"])[:10]
            write_json(ART / "bundle-sizes.json", sizes)
        elif (STUDIO / "node_modules" / ".bin" / "tsc").exists():
            item = upsert_finding("performance", "Studio production build failed",
                                  f"npm run build exited {build['code']}.",
                                  [art_ev("studio-build.log")],
                                  "cd mp-app/studio && npm run build",
                                  "Build exits 0.", "high", "certain", "blocks-release",
                                  created_by="performance-agent")
            ok, reason = verify_finding(item)
            item["status"] = "verified" if ok else "rejected"
            item["verified_by"] = "phase6-artifact-check"
            if not ok:
                item["rejection_reason"] = reason
        else:
            log("PHASE-6", "BUILD",
                f"build exited {build['code']} with no tsc in node_modules; "
                "NOT a product finding (see studio-install.log)")

        if Path(k6_bin).exists() and field_timeout(0) > 30:
            api = _start_api(api_port, Path("/tmp/mp-audit-load.db"), ART / "api-load.log")
            if api is None:
                checks["PER-01"]["detail"] = "API did not answer /health"
            else:
                try:
                    res = run([k6_bin, "run", "tools/audit/load-test.js",
                               "--summary-export", str(ART / "k6-summary.json"),
                               "--out", f"json={ART / 'k6-metrics.json'}"],
                              env_extra={"MP_API_BASE": f"http://127.0.0.1:{api_port}",
                                         "MP_LOAD_PHONE": "09120000000"},
                              timeout=field_timeout(300), log_name="k6-run")
                    if res["code"] not in (0, 99):
                        checks["PER-01"]["detail"] = f"k6 exited {res['code']}"
                finally:
                    _stop_api(api)
            prof_api = _start_api(api_port, Path("/tmp/mp-audit-prof.db"), ART / "api-profile.log",
                                  profile_out=ART / "per2.prof") if Path(k6_bin).exists() else None
            if prof_api is not None:
                try:
                    run([k6_bin, "run", "tools/audit/load-test.js", "--summary-export",
                         str(ART / "k6-profile-summary.json")],
                        env_extra={"MP_API_BASE": f"http://127.0.0.1:{api_port}",
                                   "MP_LOAD_PHONE": "09120000001"},
                        timeout=field_timeout(300), log_name="k6-profile-run")
                finally:
                    _stop_api(prof_api)
                _profile_summary(ART / "per2.prof", ART / "profile-summary.json")

        if bw_exe and (STUDIO / "dist" / "index.html").exists():
            run([bw_exe, "--config", str(ROOT / "tools" / "audit" / "bundlewatch.config.json")],
                cwd=STUDIO, timeout=field_timeout(180), log_name="bundlewatch")

        if lh_exe and chrome and (STUDIO / "dist" / "index.html").exists():
            _run_lighthouse(lh_exe, chrome, api_port, studio_port)

    # دروازهٔ PER-04/05: گزارش Lighthouse فقط وقتی امتیاز می‌گیرد که همان اجرا
    # روی `/member` با نشست معتبر نشسته باشد. یک گزارش جامانده از اجرای قبلی یا
    # اندازه‌گیری صفحهٔ `/login` نباید به اسم صفحهٔ عضو امتیاز بگیرد.
    lh_run = read_json(ART / "lighthouse-run.json", {}) or {}
    lh_ok = (lh_run.get("mode") == "authenticated"
             and "/member" in (lh_run.get("final_url") or ""))
    recorded = {
        "PER-01": _score_k6(ART / "k6-metrics.json"),
        "PER-02": _score_profile(ART / "profile-summary.json"),
        "PER-03": _score_bundlewatch(ART / "bundlewatch.log"),
        "PER-04": _score_lighthouse(ART / "lighthouse.json") if lh_ok else None,
        "PER-05": _score_cls(ART / "lighthouse.json") if lh_ok else None,
    }
    if not lh_ok:
        why = (lh_run.get("seed_rejected_reason")
               or lh_run.get("final_url") or "no authenticated lighthouse run")
        for cid in ("PER-04", "PER-05"):
            checks[cid] = {"value": 0.0, "status": "not_run",
                           "detail": f"lighthouse did not land on /member ({why}); not scored"}
    checks.update({cid: value for cid, value in recorded.items() if value})
    if checks["PER-04"]["status"] == "fail":
        lh_run = read_json(ART / "lighthouse-run.json", {}) or {}
        scored = checks["PER-04"]
        title = "Studio production build fails the Lighthouse performance budget (PER-04)"
        claim = (f"Lighthouse scored the served Studio build at {scored['value']} performance "
                 f"(target >= {PER_THRESHOLDS['lighthouse']}) on "
                 f"{lh_run.get('final_url') or 'the served page'} in "
                 f"{lh_run.get('mode', 'unknown')} mode. "
                 f"{scored['detail']}. The page answered every request, so the score is "
                 f"render and bundle cost, not error states.")
        # --report-only re-scores from artifacts on every run; reuse the earlier item
        # so repeated runs do not stack duplicate findings.
        item = next((f for f in FINDINGS if f["domain"] == "performance" and f["title"] == title), None)
        if item is None:
            item = finding(
                "performance", title, claim,
                [art_ev("lighthouse.json"), art_ev("lighthouse-run.json")],
                ("MP_AUDIT_DATE=2026-12-10 MP_LIGHTHOUSE_CLI=/tmp/mp-tools/node_modules/.bin/lighthouse "
                 "MP_CHROME_PATH=<chrome> /tmp/mp-av/bin/python tools/audit/run_audit.py --report-only"),
                "Re-run the same command with a smaller vendor bundle or a faster first paint; "
                "the finding is falsified when the score reaches 0.90.",
                "medium", "certain", "blocks-release", created_by="performance-agent")
        else:
            item["claim"] = claim
        # The artifacts this claim rests on are checked here, so a report-only run
        # (which does not reach phase9) still records it as verified.
        ok, reason = verify_finding(item)
        item["status"] = "verified" if ok else "rejected"
        item["verified_by"] = "phase6-artifact-check"
        if not ok:
            item["rejection_reason"] = reason
    if checks.get("PER-05", {}).get("status") == "fail":
        lh = read_json(ART / "lighthouse.json", {}) or {}
        shifts = (((lh.get("audits") or {}).get("layout-shifts") or {})
                  .get("details") or {}).get("items") or []
        top = max(shifts, key=lambda row: row.get("score") or 0.0, default={})
        node = (top.get("node") or {}).get("nodeLabel") or "unknown element"
        title = "Studio member page has a large Cumulative Layout Shift (PER-05)"
        cls_value = round(float((((lh.get("audits") or {})
                                .get("cumulative-layout-shift") or {})
                                .get("numericValue") or 0.0)), 3)
        claim = (f"Lighthouse measured CLS={cls_value} on the served build "
                 f"(target <= {PER_THRESHOLDS['cls']}). The largest shifting element "
                 f"is `{node}`. This is the measured layout-shift audit, not a guess "
                 f"from CSS.")
        item = next((f for f in FINDINGS if f["domain"] == "performance" and f["title"] == title),
                    None)
        if item is None:
            item = finding(
                "performance", title, claim, [art_ev("lighthouse.json"), art_ev("lighthouse-run.json")],
                ("MP_AUDIT_DATE=2026-12-10 MP_LIGHTHOUSE_CLI=/tmp/mp-tools/node_modules/.bin/lighthouse "
                 "MP_CHROME_PATH=<chrome> /tmp/mp-av/bin/python tools/audit/run_audit.py --report-only"),
                "The layout-shifts audit lists no item above 0.1 and CLS passes.",
                "medium", "certain", "warns", created_by="performance-agent")
        else:
            item["claim"] = claim
        ok, reason = verify_finding(item)
        item["status"] = "verified" if ok else "rejected"
        item["verified_by"] = "phase6-artifact-check"
        if not ok:
            item["rejection_reason"] = reason
    # k6 writes the request headers it sent, including the bearer token.
    scrubbed = scrub_artifacts()
    if scrubbed:
        log("PHASE-6", "SCRUB", f"redacted tokens in {scrubbed} evidence files")
    write_json(ART / "performance-tools.json", {
        "k6": tool_version(k6_bin) if Path(k6_bin).exists() else "UNAVAILABLE",
        "bundlewatch": tool_version(bw_exe) if bw_exe else "UNAVAILABLE",
        "lighthouse": (read_json(ART / "lighthouse.json", {}) or {}).get("lighthouseVersion", "UNAVAILABLE"),
        "chrome": chrome or "UNAVAILABLE",
    })
    log("PHASE-6", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 7 — UX
# ---------------------------------------------------------------------------
CLIENT_LIB = ROOT / "mp-app" / "client" / "lib"

# نشانه‌های UX-03. این‌ها وضعیت‌های واقعی کد صفحه‌اند، نه کلمه‌ای در مستند:
# چرخان/`_busy` برای «در حال»، `_error`/`خطا`/SnackBar برای خطا، و متن فارسی
# برای اینکه سطح کاربر فارسی است. عمداً هیچ‌کدام به SDK فلاتر نیاز ندارد.
def _strip_dart_comments(src: str) -> str:
    """کامنت‌های Dart را حذف می‌کند و رشته‌ها را دست‌نخورده نگه می‌دارد.

    بدون این کار یک کامنت مثل `// loading:` یا `// خطا` گیت را پاس می‌کرد،
    در حالی که صفحه هیچ حالت واقعی ندارد. متن فارسی داخل رشته‌ها می‌ماند،
    چون همان چیزی است که کاربر می‌بیند. بلوک `/* */` تودرتو هم پشتیبانی می‌شود.
    """
    out: list[str] = []
    i, n = 0, len(src)
    while i < n:
        ch = src[i]
        if ch == "/" and src.startswith("//", i):
            j = src.find("\n", i)
            i = n if j == -1 else j
            continue
        if ch == "/" and src.startswith("/*", i):
            depth, i = 1, i + 2
            while i < n and depth:
                if src.startswith("/*", i):
                    depth, i = depth + 1, i + 2
                elif src.startswith("*/", i):
                    depth, i = depth - 1, i + 2
                else:
                    i += 1
            continue
        if ch in "'\"":
            quote = ch * 3 if src.startswith(ch * 3, i) else ch
            out.append(quote)
            i += len(quote)
            while i < n:
                if src[i] == "\\":
                    out.append(src[i:i + 2])
                    i += 2
                    continue
                if src.startswith(quote, i):
                    out.append(quote)
                    i += len(quote)
                    break
                out.append(src[i])
                i += 1
            continue
        out.append(ch)
        i += 1
    return "".join(out)


# نشانهٔ «در حال» به‌تنهایی کافی نیست: صفحه باید همان لحظه دادهٔ ناهمگام
# بگیرد (`await` در خود صفحه) یا حالت loading یک provider را نشان دهد
# (`...when(loading: ...)`). یک اسپینر تزئینی در صفحهٔ بدون fetch، یا کلمهٔ
# «در حال» در متن ثابت، دیگر پاس نمی‌شود.
_AWAIT_CALL = re.compile(r"\bawait\s+[A-Za-z_(]")
_ASYNC_WHEN = re.compile(r"\.\s*when\s*\(")
_WHEN_LOADING = re.compile(r"\bloading\s*:\s*\(")
_FLUTTER_LOADING = re.compile(
    r"CircularProgressIndicator|LinearProgressIndicator|loading:|_busy|isLoading|_loading|در حال|لطفاً صبر")
# `error\b` هم `_error` و هم `String? error` را می‌گیرد (`_` کاراکتر کلمه است،
# پس `\berror` آن را نمی‌گرفت). نسخهٔ اول فقط `_error`/`error:` را می‌دید و
# `intake_page.dart` را بی‌دلیل رد می‌کرد.
# «ناموفق» هم متن خطای واقعی کاربر است (مثل «دریافت … ناموفق بود»).
_FLUTTER_ERROR = re.compile(r"error\b|خطا|ناموفق|SnackBar")
_WHEN_ERROR = re.compile(r"\berror\s*:\s*")
_PERSIAN_TEXT = re.compile(r"[\u0600-\u06FF]")


def _span(src: str, pos: int, opener: str, closer: str) -> tuple[str, int]:
    """بلوک متوازن `opener…closer` را از `pos` برمی‌گرداند؛ `("", -1)` اگر نبود."""
    while pos < len(src) and src[pos].isspace():
        pos += 1
    if pos >= len(src) or src[pos] != opener:
        return "", -1
    depth, start = 1, pos + 1
    j = start
    while j < len(src) and depth:
        if src[j] == opener:
            depth += 1
        elif src[j] == closer:
            depth -= 1
        j += 1
    return src[start:j - 1], j


def _handled_regions(src: str) -> list[str]:
    """بدنهٔ هر مسیر خطای واقعی: `catch`, `on Type` و `error:` در `.when(...)`.

    بدون این کار یک `_error` که فقط تعریف شده (یا فقط نمایش داده می‌شود) بی‌آنکه
    جایی گرفته شود گیت را پاس می‌کرد. `_` در `catch (_)` هم پشتیبانی می‌شود و
    بدنهٔ تک‌عبارتی `catch (e) => ...;` هم.
    """
    regions: list[str] = []
    for m in re.finditer(r"\bcatch\b|\bon\s+[A-Z]\w*", src):
        pos = m.end()
        _, end = _span(src, pos, "(", ")")
        if end != -1:
            pos = end
        while pos < len(src) and src[pos].isspace():
            pos += 1
        if pos < len(src) and src[pos] == "{":
            body, end = _span(src, pos, "{", "}")
            if end != -1:
                regions.append(body)
        elif src.startswith("=>", pos):
            end = src.find(";", pos)
            regions.append(src[pos:end if end != -1 else len(src)])
    for m in _WHEN_ERROR.finditer(src):
        # `error: (e, _) => ...` یا `error: (e, _) { ... }`؛ بدنه تا کامای
        # سطح صفر همان فراخوانی طول می‌کشد، پس پرانتز پارامترها را تمام نمی‌کند.
        regions.append(_to_comma(src, m.end()))
    return regions


def _to_comma(src: str, pos: int) -> str:
    """از `pos` تا اولین `,` در عمق صفر (یا بسته‌شدن پرانتز بیرونی)."""
    depth, j = 0, pos
    while j < len(src):
        ch = src[j]
        if ch in "([{":
            depth += 1
        elif ch in ")]}":
            if depth == 0:
                break
            depth -= 1
        elif ch == "," and depth == 0:
            break
        j += 1
    return src[pos:j]


def _has_fetch(src: str) -> bool:
    """آیا این صفحه خودش دادهٔ ناهمگام می‌گیرد؟"""
    return bool(_AWAIT_CALL.search(src)) or bool(_ASYNC_WHEN.search(src) and _WHEN_LOADING.search(src))


def flutter_surface_checks() -> tuple[list[dict], int]:
    """UX-03 — سطح فلاتر از روی درخت منبع، بدون Flutter SDK.

    `flutter analyze` و اجرای ویجت به SDK گوگل نیاز دارند و در این محیط نیستند
    (`flutter` و `dart` نصب نیستند؛ `tree-sitter-dart` هم در CI نیست). ولی آنچه
    برای «سطح فارسی و حالت‌های صفحه» لازم است از خود فایل‌های Dart خوانده
    می‌شود: locale/RTL در ریشهٔ اپ، و نشانهٔ «در حال»/«خطا»/متن فارسی در هر
    صفحه. محدودیت واقعی (تحلیل زمان‌اجرا اجرا نشده) در detail گیت می‌آید.
    """
    out: list[dict] = []
    main = CLIENT_LIB / "main.dart"
    text = _strip_dart_comments(
        main.read_text(encoding="utf-8", errors="replace")) if main.exists() else ""
    out.append({
        "name": "app-root: fa locale + supportedLocales + RTL",
        "pass": ("Locale('fa'" in text and "supportedLocales" in text
                 and "TextDirection.rtl" in text),
        "detail": rel(main) if main.exists() else "mp-app/client/lib/main.dart",
    })
    for page in sorted((CLIENT_LIB / "features").rglob("*_page.dart")):
        src = _strip_dart_comments(page.read_text(encoding="utf-8", errors="replace"))
        fetch = _has_fetch(src)
        loading = fetch and bool(_FLUTTER_LOADING.search(src))
        handled = _handled_regions(src)
        error = any(_FLUTTER_ERROR.search(region) for region in handled)
        persian = bool(_PERSIAN_TEXT.search(src))
        out.append({"name": f"{page.stem}: loading state on a real fetch",
                    "pass": loading, "detail": rel(page)})
        out.append({"name": f"{page.stem}: error state inside an error handler",
                    "pass": error,
                    "detail": f"{rel(page)} ({len(handled)} catch/on/when-error handler(s))"})
        out.append({"name": f"{page.stem}: Persian user text",
                    "pass": persian, "detail": rel(page)})
    return out, len(out) // 3


def phase7() -> dict:
    checks = {
        "UX-01": {"value": 0.0, "status": "not_run", "detail": "no axe artifact"},
        "UX-03": {"value": 0.0, "status": "not_run", "detail": "flutter-source-not-read"},
    }
    axe = read_json(ART / "axe-member.json", None)
    if axe:
        blocking = int(axe.get("blocking", 0))
        violations = int(axe.get("violations", 0))
        # نقض serious/critical یعنی کاربر معلول نمی‌تواند استفاده کند؛ هر تعداد
        # از آن شکست است. نقض minor/moderate هم امتیاز را کم می‌کند، نه صفر.
        value = 0.0 if blocking else round(max(0.0, 1.0 - violations * 0.1), 3)
        checks["UX-01"] = {
            "value": value,
            "status": "pass" if blocking == 0 else "fail",
            "detail": (f"axe {axe.get('axeVersion', '?')}: rules={violations} "
                       f"nodes={axe.get('nodes', 0)} blocking={blocking} "
                       f"byImpact={axe.get('byImpact', {})}"),
        }
        if blocking:
            ids = ", ".join(str(r.get("id")) for r in (axe.get("rules") or [])[:6])
            finding(
                "ux", "Member page has serious axe violations (UX-01)",
                (f"axe-core {axe.get('axeVersion', '?')} found {violations} violated rules and "
                 f"{axe.get('nodes', 0)} affected nodes on {axe.get('url')}; {blocking} of them "
                 f"are serious or critical ({ids}). The run used the seeded member session in "
                 f"the same Chrome as the Lighthouse measurement."),
                [art_ev("axe-member.json")],
                "node tools/audit/axe_member.mjs --port 9333 --url <member> --axe <axe-core>",
                "axe reports no serious or critical violation on /member.",
                "high", "certain", "warns", created_by="ux-agent")
    rtl_checks = []

    def rtl(name: str, ok: bool, detail: str) -> None:
        rtl_checks.append({"name": name, "pass": bool(ok), "detail": detail})

    index = STUDIO / "index.html"
    html = index.read_text(encoding="utf-8") if index.exists() else ""
    rtl_checks.append({"name": "index.html lang/dir", "pass": ('dir="rtl"' in html and 'lang="fa"' in html),
                       "detail": "index.html"})
    app = (STUDIO / "src" / "App.tsx").read_text(encoding="utf-8", errors="replace") \
        if (STUDIO / "src" / "App.tsx").exists() else ""
    rtl_checks.append({"name": "member shell dir", "pass": 'dir="rtl"' in app, "detail": "App.tsx"})
    pages = sorted((STUDIO / "src" / "pages").glob("*.tsx"))
    stateful = 0
    for page in pages:
        text = page.read_text(encoding="utf-8", errors="replace")
        if re.search(r"(loading|isLoading|در حال|error|خطا|empty|خالی)", text, re.I):
            stateful += 1
        else:
            finding("ux", f"Page without loading/error/empty state: {page.stem}",
                    "No loading, error or empty-state marker found in the page source.",
                    [file_ev(rel(page))], "grep -E 'loading|error|empty' <page>",
                    "The page handles loading, error and empty states.",
                    "low", "probable", "none", created_by="ux-agent")
    for item in rtl_checks:
        if not item["pass"]:
            finding("ux", f"RTL check failed: {item['name']}",
                    f"{item['detail']} does not satisfy the Persian RTL requirement.",
                    [file_ev(item["detail"] if item["detail"].endswith((".html", ".tsx")) else "mp-app/studio/src/App.tsx")],
                    "Inspect the document/shell for dir=\"rtl\" and lang=\"fa\".",
                    "Both attributes are present.", "medium", "certain", "warns",
                    created_by="ux-agent")
    passed = sum(1 for c in rtl_checks if c["pass"])
    checks["UX-02"] = {"value": passed / len(rtl_checks), "status": "pass" if passed == len(rtl_checks) else "fail",
                       "detail": f"{passed}/{len(rtl_checks)} RTL checks; overflow and bidi NOT_RUN"}
    checks["UX-04"] = {"value": stateful / max(1, len(pages)), "status": "pass" if stateful == len(pages) else "fail",
                       "detail": f"{stateful}/{len(pages)} pages with state marker"}

    flutter, flutter_pages = flutter_surface_checks()
    for item in flutter:
        if item["pass"]:
            continue
        finding("ux", f"Flutter surface check failed: {item['name']}",
                (f"{item['detail']} has no {item['name'].split(': ', 1)[-1]} in the "
                 "Dart source, so the shipped mobile surface cannot show that state "
                 "or is not Persian."),
                [file_ev(item["detail"])],
                "python3 tools/audit/run_audit.py --phase 7 (flutter_surface_checks)",
                f"{item['detail']} contains a {item['name']} marker.",
                "medium", "certain", "warns", created_by="ux-agent")
    flutter_passed = sum(1 for c in flutter if c["pass"])
    write_json(ART / "flutter-surface.json",
               {"pages": flutter_pages, "checks": flutter})
    checks["UX-03"] = {
        "value": round(flutter_passed / max(1, len(flutter)), 3),
        "status": "pass" if flutter and flutter_passed == len(flutter) else "fail",
        "detail": (f"{flutter_passed}/{len(flutter)} source checks over {flutter_pages} "
                   f"pages; flutter analyze and widget run NOT_RUN (no Flutter SDK)"),
    }
    log("PHASE-7", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 7b — Android package surface (unscored: findings and an artifact only)
# ---------------------------------------------------------------------------
CLIENT = ROOT / "mp-app" / "client"


def _pubspec_block(block: str) -> set[str]:
    """Direct dependency names inside one pubspec block (two-space indent)."""
    text = (CLIENT / "pubspec.yaml").read_text(encoding="utf-8", errors="replace")
    names: set[str] = set()
    inside = False
    for raw in text.splitlines():
        if re.match(rf"^{block}:", raw):
            inside = True
            continue
        if not inside:
            continue
        if raw and not raw.startswith((" ", "\t")):
            break
        m = re.match(r"^  ([a-z0-9_]+):", raw)
        if m:
            names.add(m.group(1))
    return names


def phase7_mobile() -> dict:
    """Audit the Android package without the Flutter SDK.

    Covers what the other phases never look at: the pubspec dependency set, the
    release manifest, the signing block and the user-visible app label. Each of
    these blocks a real build or ships a wrong label, and each is visible from
    the source tree, so no emulator or Gradle is needed.
    """
    checks = {
        "MOB-01": {"value": 0.0, "status": "not_run", "detail": "pubspec not found"},
        "MOB-02": {"value": 0.0, "status": "not_run", "detail": "manifest gate not run"},
        "MOB-03": {"value": 0.0, "status": "not_run", "detail": "gradle config not found"},
        "MOB-04": {"value": 0.0, "status": "not_run", "detail": "manifest label not read"},
        "MOB-05": {"value": 0.0, "status": "not_run", "detail": "no dart sources"},
    }
    pubspec = CLIENT / "pubspec.yaml"
    manifest = CLIENT / "android" / "app" / "src" / "main" / "AndroidManifest.xml"
    gradle = CLIENT / "android" / "app" / "build.gradle.kts"
    report: dict = {"checks": {}, "manifest_gate": [], "imports": {}, "label": None}
    if not pubspec.exists():
        write_json(ART / "android-gate.json", report)
        return checks

    pkg_name = re.search(r"^name:\s*(\S+)", pubspec.read_text(encoding="utf-8"), re.M)
    own_package = pkg_name.group(1) if pkg_name else ""
    runtime = _pubspec_block("dependencies")
    allowed = runtime | _pubspec_block("dev_dependencies") | {
        "flutter", "flutter_test", "flutter_localizations", own_package}

    imported: dict[str, str] = {}
    dart_files = 0
    for path in sorted((CLIENT / "lib").rglob("*.dart")):
        dart_files += 1
        for m in re.finditer(r"^\s*import\s+'package:([a-z0-9_]+)/",
                             path.read_text(encoding="utf-8", errors="replace"), re.M):
            imported.setdefault(m.group(1), rel(path))
    external = {k: v for k, v in imported.items() if k not in allowed}
    report["imports"] = {"imported": sorted(imported), "undeclared": sorted(external)}
    if dart_files:
        checks["MOB-01"] = {"value": 0.0 if external else 1.0,
                            "status": "fail" if external else "pass",
                            "detail": f"{len(external)} undeclared of {len(imported)} imports"}
    for pkg, where in sorted(external.items()):
        item = upsert_finding(
            "correctness", f"Flutter code imports package:{pkg} without declaring it",
            (f"{where} imports package:{pkg}/ but pubspec.yaml does not list {pkg} in "
             "dependencies. `flutter pub get` cannot resolve it, so `flutter analyze` "
             "and the APK build fail with uri_does_not_exist."),
            [file_ev(rel(pubspec)), file_ev(where)],
            "cd mp-app/client && flutter pub get && flutter analyze --no-fatal-infos",
            f"`package:{pkg}/` resolves after `flutter pub get` with no analyzer error.",
            "high", "certain", "blocks-release", created_by="mobile-agent")
        verify_and_mark(item)

    if manifest.exists():
        gate = run([sys.executable, "mp-app/client/tools/manifest_gate.py", "--json"],
                   timeout=field_timeout(120), log_name="android-manifest-gate")
        try:
            rows = json.loads(gate["out"] or "[]")
        except json.JSONDecodeError:
            rows = []
        report["manifest_gate"] = rows
        checks["MOB-02"] = {"value": 0.0 if rows else 1.0,
                            "status": "fail" if rows else "pass",
                            "detail": f"{len(rows)} manifest-gate findings"}
        for row in rows:
            item = upsert_finding(
                "correctness", f"Android manifest gate: {row.get('rule')}",
                str(row.get("message", "")), [file_ev(rel(manifest))],
                "python3 mp-app/client/tools/manifest_gate.py",
                "The gate prints no finding for that rule.", "high", "certain",
                "blocks-release", created_by="mobile-agent")
            verify_and_mark(item)

    if gradle.exists():
        text = gradle.read_text(encoding="utf-8", errors="replace")
        signed = ("signingConfigs" in text and "MP_ANDROID_KEYSTORE_PATH" in text
                  and "signingConfig = signingConfigs.getByName" in text)
        checks["MOB-03"] = {"value": 1.0 if signed else 0.0,
                            "status": "pass" if signed else "fail",
                            "detail": "release signing comes from env vars" if signed
                                      else "release build type has no signing config"}
        if not signed:
            item = upsert_finding(
                "correctness", "Android release build has no signing configuration",
                "app/build.gradle.kts does not wire a release signingConfig, so a "
                "release APK is unsigned and cannot be installed or shipped.",
                [file_ev(rel(gradle))],
                "grep -n 'signingConfig' mp-app/client/android/app/build.gradle.kts",
                "The release build type resolves a signingConfig.", "high", "certain",
                "blocks-release", created_by="mobile-agent")
            verify_and_mark(item)

    if manifest.exists():
        label = re.search(r'android:label="([^"]*)"', manifest.read_text(encoding="utf-8"))
        value = label.group(1) if label else None
        report["label"] = value
        # A label equal to the package name puts the internal id on the launcher.
        placeholder = bool(value is not None and (
            value == own_package
            or (not value.startswith("@string/") and re.fullmatch(r"[a-z0-9_]+", value) is not None)))
        checks["MOB-04"] = {"value": 0.0 if placeholder else 1.0,
                            "status": "fail" if placeholder else "pass",
                            "detail": f"label={value!r}"}
        if placeholder:
            item = upsert_finding(
                "ux", "Android launcher label is the package name",
                f"android:label is {value!r}: the launcher shows an internal id, not "
                "the product name.", [file_ev(rel(manifest))],
                "grep -n 'android:label' mp-app/client/android/app/src/main/AndroidManifest.xml",
                "The label resolves to the product name (for example @string/app_name).",
                "low", "certain", "warns", created_by="mobile-agent")
            verify_and_mark(item)

    unused = sorted(p for p in runtime if p not in imported)
    if runtime:
        checks["MOB-05"] = {"value": 0.0 if unused else 1.0,
                            "status": "fail" if unused else "pass",
                            "detail": f"unused runtime deps: {', '.join(unused) or 'none'}"}
    report["unused_runtime_dependencies"] = unused
    for pkg in unused:
        item = upsert_finding(
            "quality", f"Declared Flutter dependency is never imported: {pkg}",
            f"pubspec.yaml lists {pkg} but no file under lib/ imports it. It adds "
            "APK size and attack surface without a use.",
            [file_ev(rel(pubspec))], "grep -r 'package:%s/' mp-app/client/lib" % pkg,
            "The dependency is imported, or removed from pubspec.yaml.",
            "low", "certain", "none", created_by="mobile-agent")
        verify_and_mark(item)

    write_json(ART / "android-gate.json", report)
    log("PHASE-7B", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


def verify_and_mark(item: dict) -> None:
    """Check the evidence of a finding raised outside phase 9."""
    ok, reason = verify_finding(item)
    item["status"] = "verified" if ok else "rejected"
    item["verified_by"] = "phase7b-file-check"
    if not ok:
        item["rejection_reason"] = reason


# ---------------------------------------------------------------------------
# Phase 8 — compliance
# ---------------------------------------------------------------------------
def phase8() -> dict:
    checks: dict[str, dict] = {}
    gpl_hits = []
    for pkg in (STUDIO / "node_modules").glob("*/package.json"):
        data = read_json(pkg, {}) or {}
        lic = data.get("license") or (data.get("licenses") or [{}])[0].get("type", "")
        if isinstance(lic, dict):
            lic = lic.get("type", "")
        if re.search(r"GPL", str(lic), re.I) and "LGPL" not in str(lic):
            gpl_hits.append({"path": rel(pkg), "license": str(lic)})
    for meta in Path("/tmp/mp-av/lib").glob("python3.*/site-packages/*.dist-info/METADATA"):
        text = meta.read_text(encoding="utf-8", errors="replace")[:4000]
        m = re.search(r"^License:\s*(.+)$", text, re.M)
        if m and re.search(r"\bAGPL|\bGPL", m.group(1), re.I) and "LGPL" not in m.group(1):
            gpl_hits.append({"path": rel(meta), "license": m.group(1).strip()})
    checks["COM-01"] = {"value": 0.0 if gpl_hits else 1.0, "status": "fail" if gpl_hits else "pass",
                        "detail": f"gpl_components={len(gpl_hits)}"}
    for hit in gpl_hits[:20]:
        finding("compliance", "GPL/AGPL component in proprietary product",
                f"{hit['path']} declares {hit['license']}.",
                [file_ev(hit["path"])],
                "Inspect the package license field.",
                "The component is not GPL/AGPL.", "high", "certain", "blocks-release",
                created_by="compliance-agent")

    notice = (ROOT / "NOTICE-THIRD-PARTY.md").read_text(encoding="utf-8", errors="replace") \
        if (ROOT / "NOTICE-THIRD-PARTY.md").exists() else ""
    direct = set()
    pkg = read_json(STUDIO / "package.json", {}) or {}
    direct |= set((pkg.get("dependencies") or {}).keys()) | set((pkg.get("devDependencies") or {}).keys())
    missing_notice = sorted(d for d in direct if d not in notice)
    checks["COM-02"] = {"value": 0.0 if missing_notice else 1.0,
                        "status": "fail" if missing_notice else "pass",
                        "detail": f"direct_deps_missing_from_notice={len(missing_notice)}"}
    if missing_notice:
        finding("compliance", "NOTICE is stale for direct npm dependencies",
                f"{len(missing_notice)} direct dependencies are absent from NOTICE-THIRD-PARTY.md: "
                f"{missing_notice[:8]}.", [file_ev("NOTICE-THIRD-PARTY.md")],
                "Compare package.json dependencies with NOTICE-THIRD-PARTY.md.",
                "Every direct dependency is listed.", "medium", "probable", "warns",
                created_by="compliance-agent")

    adrs = sorted((ROOT / "docs" / "MuscleParadise" / "adr").glob("[0-9]*.md"))
    refs = ""
    for doc in (ROOT / "docs" / "MuscleParadise" / "GATES-INDEX.md",
                ROOT / "docs" / "MuscleParadise" / "KNOWLEDGE-MAP.fa.md"):
        if doc.exists():
            refs += doc.read_text(encoding="utf-8", errors="replace")
    documented = [a for a in adrs if f"ADR-{a.stem.split('-')[0]}" in refs or a.name in refs]
    checks["COM-03"] = {"value": len(documented) / max(1, len(adrs)),
                        "status": "pass" if len(documented) == len(adrs) else "fail",
                        "detail": f"adrs={len(adrs)} referenced={len(documented)}"}
    if len(documented) != len(adrs):
        finding("compliance", "ADR missing from gates index or knowledge map",
                f"{len(adrs) - len(documented)} ADR files are not referenced.",
                [file_ev("docs/MuscleParadise/GATES-INDEX.md")],
                "Compare docs/MuscleParadise/adr/*.md with GATES-INDEX.md references.",
                "Every ADR is referenced.", "low", "probable", "none",
                created_by="compliance-agent")

    readme = (ROOT / "README.md").read_text(encoding="utf-8", errors="replace")
    no_go = "NO-GO" in readme
    tracked = (ROOT / "docs" / "MuscleParadise" / "PROJECT-TRUTH.md").exists()
    checks["COM-04"] = {"value": 1.0 if no_go and tracked else 0.0,
                        "status": "pass" if no_go and tracked else "fail",
                        "detail": f"release_no_go_stated={no_go} project_truth={tracked}"}
    log("PHASE-8", "DONE", json.dumps({k: v["status"] for k, v in checks.items()}))
    return checks


# ---------------------------------------------------------------------------
# Phase 9 — verifier
# ---------------------------------------------------------------------------
def verify_finding(item: dict, strict: bool = False) -> tuple[bool, str]:
    evidence = item.get("evidence") or []
    if not evidence:
        return False, "no-evidence"
    for ev in evidence:
        etype = ev.get("type")
        if etype == "file":
            path = ROOT / ev.get("path", "")
            if not path.exists():
                if path.is_dir():
                    continue
                return False, "missing-file"
            if not path.is_file():
                continue
            lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
            line = ev.get("line")
            if line:
                if line > len(lines):
                    return False, "line-out-of-range"
                if strict and ev.get("snippet"):
                    normalized = re.sub(r"\s+", " ", ev["snippet"]).strip()
                    if normalized not in re.sub(r"\s+", " ", lines[line - 1]):
                        return False, "snippet-mismatch"
        elif etype == "artifact":
            if not (ROOT / ev.get("path", "")).exists():
                return False, "missing-artifact"
        elif etype == "tool_output":
            pass
        else:
            return False, "unknown-evidence-type"
    return True, "ok"


def phase9(checks: dict) -> None:
    verified = 0
    for item in FINDINGS:
        ok, reason = verify_finding(item, strict=False)
        if ok:
            ok2, reason2 = verify_finding(item, strict=True)
            if not ok2:
                ok, reason = ok2, reason2
        if ok:
            item["status"] = "verified"
            item["verified_by"] = "verifier-agent"
            verified += 1
        else:
            item["status"] = "rejected"
            item["rejection_reason"] = reason
            item["verified_by"] = "verifier-agent"
            log("VERIFIER", "REJECTED", f"{item['id']} reason={reason}")
    write_json(EVID / "findings.verified.json",
               [f for f in FINDINGS if f["status"] == "verified"])
    write_json(EVID / "findings.json", FINDINGS)
    log("PHASE-9", "DONE", f"verified={verified} rejected={len(FINDINGS) - verified}")


# ---------------------------------------------------------------------------
# Phase 10 — scoring, gates, report
# ---------------------------------------------------------------------------
def compute_scores(checks_by_domain: dict) -> dict:
    domains = {}
    for domain, weights in CHECK_WEIGHTS.items():
        checks = checks_by_domain.get(domain, {})
        total_w = 0.0
        acc = 0.0
        incomplete = False
        rows = []
        for cid, weight in weights.items():
            c = checks.get(cid, {"value": 0.0, "status": "not_run", "detail": "missing"})
            status = c.get("status", "not_run")
            rows.append({"id": cid, "value": round(float(c.get("value", 0.0)), 4),
                         "status": status, "weight": weight, "detail": c.get("detail", "")})
            if status == "not_run":
                incomplete = True
                continue
            if c.get("incomplete"):
                incomplete = True
            total_w += weight
            acc += float(c.get("value", 0.0)) * weight
        score = (100 * acc / total_w) if total_w else None
        if score is not None and incomplete:
            score = min(score, 70.0)
        domains[domain] = {"score": round(score, 1) if score is not None else None,
                           "checks": rows, "incomplete": incomplete,
                           "runnable_weight": round(total_w, 2)}
    scored = {d: v for d, v in domains.items() if v["score"] is not None}
    weight_sum = sum(WEIGHTS[d] for d in scored)
    raw = sum(v["score"] * WEIGHTS[d] for d, v in scored.items())
    overall = raw / weight_sum if weight_sum else 0.0
    missing_weight = round(1.0 - weight_sum, 4)
    return {
        "domains": domains,
        "overall": round(overall, 1),
        "overall_status": "INCOMPLETE" if missing_weight > 0 else "FINAL",
        "overall_bounds": {
            "low": round(raw, 1),
            "high": round(min(100.0, raw + missing_weight * 100), 1),
        },
        "scored_weight": round(weight_sum, 2),
        "missing_weight": missing_weight,
        "unscored_domains": sorted(set(WEIGHTS) - set(scored)),
    }


def evaluate_gates(scores: dict) -> dict:
    verified = [f for f in FINDINGS if f["status"] == "verified"]
    gates = {}
    g1 = [f for f in verified if f["severity"] == "critical"]
    gates["G1"] = {"result": "fail" if g1 else "pass", "status": "final",
                   "detail": f"verified open critical={len(g1)}"}
    g2 = [f for f in verified if f["domain"] == "security" and f["severity"] == "high"]
    gates["G2"] = {"result": "fail" if g2 else "pass", "status": "final",
                   "detail": f"verified high security={len(g2)}"}
    missing_weight = float(scores.get("missing_weight", 0.0))
    bounds = scores.get("overall_bounds", {"low": scores["overall"], "high": scores["overall"]})
    if missing_weight > 0:
        if bounds["high"] < 85:
            g3_result, g3_status = "fail", "provisional"
        elif bounds["low"] >= 85:
            g3_result, g3_status = "pass", "provisional"
        else:
            g3_result, g3_status = "indeterminate", "incomplete"
        gates["G3"] = {
            "result": g3_result,
            "status": g3_status,
            "detail": (f"overall={scores['overall']} is provisional; possible range "
                       f"[{bounds['low']}, {bounds['high']}]; "
                       f"{', '.join(scores.get('unscored_domains', []))} has no runnable check"),
        }
    else:
        gates["G3"] = {"result": "fail" if scores["overall"] < 85 else "pass",
                       "status": "final", "detail": f"overall={scores['overall']}"}
    low = [d for d, v in scores["domains"].items() if v["score"] is not None and v["score"] < 70]
    gates["G4"] = {"result": "warn" if low else "pass", "status": "final",
                   "detail": f"domains_below_70={low}"}
    prev = None
    runs = sorted(p for p in (ROOT / "evidence").glob("audit-*") if p != EVID)
    for p in reversed(runs):
        prev = read_json(p / "scores.json", None)
        if prev:
            break
    if not prev:
        gates["G5"] = {"result": "pass", "status": "final", "detail": "no-baseline"}
    else:
        delta = round(prev.get("overall", 0.0) - scores["overall"], 1)
        gates["G5"] = {"result": "warn" if delta > 3.0 else "pass", "status": "final",
                       "detail": f"delta={delta}"}
    g6 = [f for f in verified if f["confidence"] == "needs-human-review"]
    gates["G6"] = {"result": "human" if g6 else "pass", "status": "final",
                   "detail": f"needs_human_review={len(g6)}"}
    return gates


def html_escape(text: str) -> str:
    return (str(text).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def write_report(scores: dict, gates: dict, calibration: dict, inventory: dict,
                 tool_versions: dict, run_id: str, commit: str, partial: bool,
                 reliable: bool) -> None:
    verified = [f for f in FINDINGS if f["status"] == "verified"]
    rows = []
    for f in verified:
        ev = ", ".join(
            f"{e.get('path')}" + (f":{e.get('line')}" if e.get("line") else "")
            for e in f.get("evidence", [])
        )
        rows.append(
            f"<tr><td><code>{html_escape(f['id'])}</code></td><td>{html_escape(f['domain'])}</td>"
            f"<td><span class='sev {f['severity']}'>{f['severity']}</span></td>"
            f"<td><b>{html_escape(f['title'])}</b><br>{html_escape(f['claim'])}"
            f"<br><small>evidence: {html_escape(ev)}</small>"
            f"<br><small>repro: {html_escape(f['reproduction'])}</small>"
            f"<br><small>falsify: {html_escape(f['falsification_test'])}</small></td></tr>"
        )
    domain_bars = "".join(
        f"<div class='barrow'><span>{d}</span><div class='bar'><i style='width:{(v['score'] or 0)}%'></i></div>"
        f"<b>{v['score'] if v['score'] is not None else 'N/A'}</b></div>"
        for d, v in scores["domains"].items()
    )
    gate_rows = "".join(
        f"<tr><td>{g}</td><td class='{v['result']}'>{v['result']}</td>"
        f"<td>{v.get('status', 'final')}</td><td>{html_escape(v['detail'])}</td></tr>"
        for g, v in gates.items()
    )
    if calibration.get("kappa") is None and calibration.get("g7") == "indeterminate":
        badge = "PARTIAL · کالیبراسیون نامعین"
    elif not reliable:
        badge = "UNRELIABLE"
    else:
        badge = "PARTIAL" if partial else "RELIABLE"
    overall_note = ""
    if scores.get("overall_status") == "INCOMPLETE":
        bounds = scores.get("overall_bounds", {})
        overall_note = (
            f"<p class='warn'>این امتیاز <b>موقتی (INCOMPLETE)</b> است: دامنه‌های "
            f"{', '.join(scores.get('unscored_domains', []))} check قابل‌اجرا ندارند. "
            f"بازهٔ ممکن امتیاز کل: {bounds.get('low')} تا {bounds.get('high')}.</p>"
        )
    perf = scores["domains"].get("performance", {})
    perf_rows = "".join(
        f"<tr><td><code>{html_escape(c['id'])}</code></td><td class='{c['status']}'>"
        f"{html_escape(c['status'])}</td><td>{c['value']}</td>"
        f"<td><small>{html_escape(c['detail'])}</small></td></tr>"
        for c in perf.get("checks", [])
    )
    perf_card = (
        f"<div class='card'><h2>سنجش performance</h2>"
        f"<p>امتیاز دامنه: <b>{perf.get('score') if perf.get('score') is not None else 'N/A'}</b></p>"
        f"<table><tr><th>check</th><th>وضعیت</th><th>مقدار</th><th>اندازه‌گیری</th></tr>"
        f"{perf_rows}</table></div>"
    ) if perf_rows else ""
    kappa = calibration.get("kappa")
    kappa_text = "تعریف‌نشده (degenerate)" if kappa is None else str(kappa)
    calibration_note = html_escape(calibration.get("kappa_note", ""))
    disagreements = calibration.get("disagreements", [])
    disagreement_rows = "".join(
        f"<tr><td><code>{html_escape(d['detector'])}</code></td>"
        f"<td><code>{html_escape(d['location'])}</code></td>"
        f"<td>{html_escape(d['kind'])} / {html_escape(d.get('control_source', ''))}</td>"
        f"<td>{d['rater_a']}</td><td>{d['rater_b']}</td>"
        f"<td><small>{html_escape(d.get('note', ''))}</small></td></tr>"
        for d in disagreements
    ) or "<tr><td colspan='6'>اختلافی ثبت نشد</td></tr>"
    sample_html = (
        f"<p>نمونهٔ داوری: {calibration.get('judged_pairs')} جفت "
        f"({calibration.get('judged_positives')} مثبت، {calibration.get('judged_negatives')} منفی) · "
        f"اختلاف بین دو verifier: {len(disagreements)} · "
        f"کنترل منفی موجود در baseline حذف‌شده: {calibration.get('baseline_detections_excluded')}</p>"
    )
    html = f"""<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>گزارش ممیزی {html_escape(run_id)}</title>
<style>
body{{font-family:Vazirmatn,Tahoma,sans-serif;background:#0f1115;color:#e7e9ee;margin:0;padding:24px}}
h1,h2{{margin:0 0 12px}} .card{{background:#171a21;border:1px solid #2a2f3a;border-radius:14px;padding:18px;margin:14px 0}}
.big{{font-size:56px;font-weight:800;color:#c8a24a}} .badge{{display:inline-block;padding:4px 10px;border-radius:999px;background:#3a2f12;color:#f0c96a}}
table{{width:100%;border-collapse:collapse;font-size:14px}} td,th{{border-bottom:1px solid #2a2f3a;padding:8px;vertical-align:top;text-align:right}}
.pass{{color:#6ee7a8}} .fail{{color:#ff7b72}} .warn{{color:#f0c96a}} .human{{color:#8ab4ff}}
.barrow{{display:flex;align-items:center;gap:12px;margin:8px 0}} .barrow span{{width:110px}}
.bar{{flex:1;background:#232833;height:14px;border-radius:8px;overflow:hidden}} .bar i{{display:block;height:100%;background:linear-gradient(90deg,#7c5cff,#d6b650)}}
.sev{{padding:2px 8px;border-radius:999px;font-size:12px}} .critical{{background:#5b1b1b}} .high{{background:#5b2a12}} .medium{{background:#4a3f12}} .low{{background:#1f3a2a}} .info{{background:#22303f}}
code{{font-family:monospace;direction:ltr;display:inline-block}}
</style></head><body>
<div class="card"><h1>ممیزی خودکار Muscle Paradise</h1>
<p>run id: <code>{html_escape(run_id)}</code> · commit: <code>{html_escape(commit)}</code> · date: {html_escape(EVID.name)} · spec v1</p>
<div class="big">{scores['overall']}{'*' if scores.get('overall_status') == 'INCOMPLETE' else ''}</div>
<span class="badge">{badge}</span>{overall_note}</div>
<div class="card"><h2>امتیاز دامنه‌ها</h2>{domain_bars}
<p><small>دامنه‌های بدون check قابل‌اجرا در امتیاز کل وزن‌دهی نمی‌شوند: {', '.join(scores['unscored_domains']) or 'ندارد'}.</small></p></div>
<div class="card"><h2>دروازه‌ها</h2><table><tr><th>گیت</th><th>نتیجه</th><th>وضعیت</th><th>دلیل</th></tr>{gate_rows}</table></div>
{perf_card}
<div class="card"><h2>یافته‌های تأییدشده ({len(verified)})</h2>
<table><tr><th>ID</th><th>دامنه</th><th>شدت</th><th>یافته</th></tr>{''.join(rows)}</table></div>
<div class="card"><h2>گواهی کالیبراسیون</h2>
<p>precision: {calibration.get('precision')} · recall: {calibration.get('recall')} · "
"kappa: {kappa_text} · kappa_status: {html_escape(calibration.get('kappa_status'))} · "
"observed_agreement: {calibration.get('observed_agreement')} · G7: {html_escape(calibration.get('g7'))}</p>
{sample_html}
<table><tr><th>detector</th><th>location</th><th>نوع</th><th>rater A</th><th>rater B</th><th>علت اختلاف</th></tr>{disagreement_rows}</table>
<p><small>{calibration_note}</small></p></div>
<div class="card"><h2>ابزارها</h2><pre style="direction:ltr;text-align:left">{html_escape(json.dumps(tool_versions, indent=1, ensure_ascii=False))}</pre></div>
<div class="card"><h2>روش</h2><p>این اجرا با پایپ‌لاین قطعی ابزارها انجام شد (بدون LLM). checkهای بدون ابزار NOT_RUN ثبت شده‌اند.</p></div>
</body></html>"""
    (EVID / "report.html").write_text(html, encoding="utf-8")


def write_machine_report(scores, gates, calibration, run_id, commit, reliable, partial, exit_code):
    by_sev = {s: 0 for s in ("critical", "high", "medium", "low", "info")}
    for f in FINDINGS:
        if f["status"] == "verified":
            by_sev[f["severity"]] = by_sev.get(f["severity"], 0) + 1
    report = {
        "run_id": run_id,
        "commit": commit,
        "date": utc(),
        "overall": scores["overall"],
        "overall_status": scores.get("overall_status", "FINAL"),
        "overall_bounds": scores.get("overall_bounds"),
        "reliable": reliable,
        "partial": partial,
        "domains": {d: (v["score"] if v["score"] is not None else -1) for d, v in scores["domains"].items()},
        "gates": {g: v["result"] for g, v in gates.items()},
        "gates_status": {g: v.get("status", "final") for g, v in gates.items()},
        "findings_summary": {
            "total": len(FINDINGS),
            "verified": sum(1 for f in FINDINGS if f["status"] == "verified"),
            "rejected": sum(1 for f in FINDINGS if f["status"] == "rejected"),
            "by_severity": by_sev,
            "needs_human_review": sum(1 for f in FINDINGS if f["confidence"] == "needs-human-review"),
        },
        "calibration": {k: calibration.get(k) for k in
                        ("precision", "recall", "kappa", "kappa_status", "observed_agreement", "g7",
                         "judged_pairs", "judged_positives", "judged_negatives", "sample_floor")},
        "calibration_disagreements": len(calibration.get("disagreements", [])),
        "exit_code": exit_code,
    }
    write_json(EVID / "report.json", report)


def field_timeout(default: int) -> int:
    left = int(budget_left())
    return max(60, min(default, left - 60))


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--run-id", default=None)
    parser.add_argument("--report-only", action="store_true",
                        help="reuse existing findings/scores/gates; run calibration and reports")
    args = parser.parse_args()
    EVID.mkdir(parents=True, exist_ok=True)
    ART.mkdir(exist_ok=True)
    SARIF.mkdir(exist_ok=True)

    if args.report_only:
        FINDINGS[:] = read_json(EVID / "findings.json", []) or []
        scores = read_json(EVID / "scores.json", None)
        inventory = read_json(EVID / "inventory.json", {}) or {}
        tools = read_json(EVID / "tool-versions.json", {}) or {}
        if not scores:
            print("missing scores.json; run the full audit first")
            return 3
        # Annotate older scores.json with the provisional/INCOMPLETE fields.
        if "overall_bounds" not in scores:
            scored = {d: v for d, v in scores["domains"].items() if v["score"] is not None}
            weight_sum = sum(WEIGHTS[d] for d in scored)
            raw = sum(v["score"] * WEIGHTS[d] for d, v in scored.items())
            missing_weight = round(1.0 - weight_sum, 4)
            scores.update({
                "scored_weight": round(weight_sum, 2),
                "missing_weight": missing_weight,
                "overall_status": "INCOMPLETE" if missing_weight > 0 else "FINAL",
                "overall_bounds": {"low": round(raw, 1),
                                   "high": round(min(100.0, raw + missing_weight * 100), 1)},
                "unscored_domains": sorted(set(WEIGHTS) - set(scored)),
            })
            write_json(EVID / "scores.json", scores)
        # Performance is the one domain whose evidence lives in artifacts, not in a
        # scanner exit code: re-score it from what was recorded, so --report-only
        # reports measured performance instead of a stale NOT_RUN.
        perf = phase6(reuse_only=True)
        if any(v.get("status") != "not_run" for v in perf.values()):
            by_domain = {d: {c["id"]: {"value": c["value"], "status": c["status"],
                                         "detail": c["detail"]} for c in v["checks"]}
                         for d, v in scores["domains"].items()}
            by_domain["performance"] = perf
            refreshed = compute_scores(by_domain)
            refreshed.update({"run_id": scores.get("run_id"), "commit": scores.get("commit"),
                              "computed_at": utc(), "performance_source": "evidence/artifacts"})
            scores = refreshed
            write_json(EVID / "scores.json", scores)
            log("PHASE-6", "RECOMPUTED",
                json.dumps({k: {"status": v["status"], "detail": v["detail"]}
                            for k, v in perf.items()}))

        # The Android surface is static, so re-run it here: a report-only pass must
        # not keep findings that the current tree no longer reproduces.
        safe_mobile = {}
        try:
            safe_mobile = phase7_mobile()
        except Exception:  # noqa: BLE001
            log("PHASE-7B", "ERROR", traceback.format_exc().replace("\n", " | ")[:800])
        write_json(EVID / "mobile.json", safe_mobile)

        commit = inventory.get("commit", "") or scores.get("commit", "")
        run_id = args.run_id or scores.get("run_id") or f"{DATE}-{commit[:7]}"
        partial = tools.get("docker") == "UNAVAILABLE"
        gates = evaluate_gates(scores)
        calibration = run_calibration()
        write_json(EVID / "calibration.json", calibration)
        # Findings can also be raised while re-scoring (phase6), so persist the list
        # here; otherwise findings.json and the report disagree.
        write_json(EVID / "findings.json", FINDINGS)
        write_json(EVID / "findings.verified.json",
                   [f for f in FINDINGS if f["status"] == "verified"])
        reliable = bool(calibration.get("reliable"))
        g7 = calibration.get("g7", "fail" if not reliable else "pass")
        gates["G7"] = {"result": g7,
                       "status": "incomplete" if g7 == "indeterminate" else "final",
                       "detail": f"precision={calibration.get('precision')} "
                                 f"recall={calibration.get('recall')} kappa={calibration.get('kappa')} "
                                 f"kappa_status={calibration.get('kappa_status')}"}
        write_json(EVID / "gates.json", gates)
        log("CALIBRATION", "DONE",
            f"precision={calibration.get('precision')} recall={calibration.get('recall')} "
            f"kappa={calibration.get('kappa')} status={calibration.get('kappa_status')} g7={g7}")
        verified = [f for f in FINDINGS if f["status"] == "verified"]
        g3 = gates.get("G3", {})
        hard_block = (any(f["severity"] == "critical" for f in verified)
                      or any(f["domain"] == "security" and f["severity"] == "high" for f in verified)
                      or g3.get("result") == "fail" or g7 == "fail")
        indeterminate = (not hard_block) and (
            partial or g7 == "indeterminate" or g3.get("status") in ("provisional", "incomplete"))
        exit_code = 1 if hard_block else (3 if indeterminate else 0)
        log("GATES", "RESULT",
            f"exit_code={exit_code} failed={[g for g, v in gates.items() if v['result'] in ('fail', 'human')]}")
        write_report(scores, gates, calibration, inventory, tools, run_id, commit, partial, reliable)
        write_machine_report(scores, gates, calibration, run_id, commit, reliable, partial, exit_code)
        qa = ROOT / "qa-report" / f"audit-{DATE}"
        qa.mkdir(parents=True, exist_ok=True)
        shutil.copy2(EVID / "report.html", qa / "report.html")
        shutil.copy2(EVID / "report.json", qa / "report.json")
        log("REPORTER", "DONE", f"qa={rel(qa)} exit={exit_code}")
        return exit_code

    if LOG.exists():
        LOG.unlink()
    try:
        pref = preflight()
    except SystemExit as exc:
        return int(exc.code or 2)

    commit = pref["commit"]
    run_id = args.run_id or f"{DATE}-{commit[:7]}"
    log("ORCHESTRATOR", "START", f"run_id={run_id} walls={WALL}s")
    tools = {t: tool_version(t) for t in (
        "git", "python3", "node", "npm", "docker", "semgrep", "bandit", "gitleaks",
        "trufflehog", "trivy", "osv-scanner", "pip-audit", "mutmut", "schemathesis",
        "import-linter", "radon", "npx", "sqlite3")}
    tools["python-venv"] = PY
    write_json(EVID / "tool-versions.json", tools)

    partial = False
    checks = {}

    def safe(label: str, fn):
        nonlocal partial
        try:
            return fn()
        except Exception:  # noqa: BLE001
            partial = True
            log(label, "ERROR", traceback.format_exc().replace("\n", " | ")[:1800])
            return {}

    safe("PHASE-0", lambda: phase0(commit, pref))
    inventory = read_json(EVID / "inventory.json", None) or safe("PHASE-1", lambda: phase1(commit)) or {"commit": commit}
    checks["quality"] = safe("PHASE-2", phase2)
    checks["security"] = safe("PHASE-3", phase3)
    checks["correctness"] = safe("PHASE-4", phase4)
    checks["data"] = safe("PHASE-5", phase5)
    checks["performance"] = safe("PHASE-6", phase6)
    checks["ux"] = safe("PHASE-7", phase7)
    checks["mobile"] = safe("PHASE-7B", phase7_mobile)
    checks["compliance"] = safe("PHASE-8", phase8)

    if not (ART / "routes-conformance.json").exists():
        partial = True
        log("PHASE-3", "MISSING", "check_routes_conformance.py did not run")
    write_json(EVID / "tool-versions.json", tools)

    phase9(checks)
    scores = compute_scores(checks)
    scores["run_id"] = run_id
    scores["commit"] = commit
    scores["computed_at"] = utc()
    write_json(EVID / "scores.json", scores)
    gates = evaluate_gates(scores)
    write_json(EVID / "gates.json", gates)

    calibration = run_calibration()
    reliable = bool(calibration.get("reliable"))
    write_json(EVID / "calibration.json", calibration)
    g7 = calibration.get("g7", "fail" if not reliable else "pass")
    gates["G7"] = {"result": g7,
                   "status": "incomplete" if g7 == "indeterminate" else "final",
                   "detail": f"precision={calibration.get('precision')} "
                             f"recall={calibration.get('recall')} kappa={calibration.get('kappa')} "
                             f"kappa_status={calibration.get('kappa_status')}"}
    write_json(EVID / "gates.json", gates)

    verified = [f for f in FINDINGS if f["status"] == "verified"]
    g3 = gates.get("G3", {})
    hard_block = (any(f["severity"] == "critical" for f in verified)
                  or any(f["domain"] == "security" and f["severity"] == "high" for f in verified)
                  or g3.get("result") == "fail" or g7 == "fail")
    indeterminate = (not hard_block) and (
        partial or g7 == "indeterminate" or g3.get("status") in ("provisional", "incomplete"))
    exit_code = 1 if hard_block else (3 if indeterminate else 0)
    log("GATES", "RESULT",
        f"exit_code={exit_code} failed={[g for g, v in gates.items() if v['result'] in ('fail', 'human')]}")

    write_report(scores, gates, calibration, inventory, tools, run_id, commit, partial, reliable)
    write_machine_report(scores, gates, calibration, run_id, commit, reliable, partial, exit_code)

    qa = ROOT / "qa-report" / f"audit-{DATE}"
    qa.mkdir(parents=True, exist_ok=True)
    shutil.copy2(EVID / "report.html", qa / "report.html")
    shutil.copy2(EVID / "report.json", qa / "report.json")
    log("REPORTER", "DONE", f"qa={rel(qa)} exit={exit_code}")

    runs = sorted(p for p in (ROOT / "evidence").glob("audit-*") if p.is_dir())
    for old in runs[:-10]:
        shutil.rmtree(old, ignore_errors=True)
        log("RETENTION", "PRUNED", rel(old))
    return exit_code


# Calibration is imported late to keep the main flow readable.
from audit_calibration import run_calibration  # noqa: E402

if __name__ == "__main__":
    raise SystemExit(main())
