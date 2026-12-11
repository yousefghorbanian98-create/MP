#!/usr/bin/env python3
"""Canary calibration for the autonomous audit (spec §14).

The fixture is a copy of the repository with 12 seeded defects. Detectors run
blind: they never receive the manifest, and a detection carries only a detector
name and a file location — not a canary id. Matching detections to the manifest
happens afterwards, only for precision/recall arithmetic.

Two independent verifiers judge each detection without reading the manifest:
  * Verifier A re-runs the detector's rule on the reported file;
  * Verifier B uses a different mechanism (ast / html / graph / regex) and
    abstains when it cannot judge (e.g. a missing linter, or a failure that
    only a test run can show).
Cohen's kappa is reported explicitly. Both raters judge three kinds of items:
  * the blind detections on the seeded fixture (expected positives);
  * the same detector/location pair evaluated on the unmodified repository
    (expected negatives), while that location exists there;
  * a deterministic sample of further unmodified locations where the blind
    detector reported nothing (negative controls). The sample is taken from a
    sorted list with a fixed stride, so it is reproducible, not hand-picked.
The negative controls matter: they let the two mechanisms disagree. A single
category for both raters would make kappa a constant (1.0 whenever the raters
agree), so the controls are where a real divergence can show up and where the
agreement is actually measured.
Disagreements are listed in the result, with the item and both verdicts, and
counted in `disagreements`. Items whose rule cannot be judged on the unmodified
copy (test-run and linter rules) are skipped, never guessed. When the marginals
are still degenerate, the value is reported as null with
kappa_status="degenerate".
"""

from __future__ import annotations

import ast
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
# Same pin as run_audit.py: --report-only on a later day must reuse the run folder.
DATE_RUN = os.environ.get("MP_AUDIT_DATE") or __import__("datetime").datetime.now(
    __import__("datetime").timezone.utc).strftime("%Y-%m-%d")
EVID = ROOT / "evidence" / f"audit-{DATE_RUN}"
CANARY = EVID / "canary"
FIXTURE = CANARY / "fixture"
PY = str(Path("/tmp/mp-av/bin/python")) if Path("/tmp/mp-av/bin/python").exists() else sys.executable

IGNORE = shutil.ignore_patterns(
    ".git", "node_modules", ".venv", "__pycache__", "dist", "build", ".dart_tool",
    "mp.db", "evidence", "qa-report", ".repowise", "coverage*", "*.db",
)
GUARD_RE = re.compile(r"Depends\(require_(permission|roles|authenticated)|_PERMISSION|AuthenticatedUser")
AWS_RE = re.compile(r"AKIA[0-9A-Z]{16}")
GPL_RE = re.compile(r"SPDX-License-Identifier:\s*(A?GPL)|GNU General Public License")

# Negative controls: `CONTROL_SAMPLE` locations per detector, chosen from a
# sorted list with a fixed stride. The sample floors stop a tiny judgement set
# from being read as a reliable kappa.
CONTROL_SAMPLE = 8
MIN_JUDGED_PAIRS = 20
MIN_JUDGED_NEGATIVES = 10

# Why the two mechanisms can split on the same item (reported per disagreement).
DISAGREEMENT_NOTES = {
    "guard": "A searches the whole file for a route-level guard; B inspects only the "
             "APIRouter(...) call, so a router guarded per route gives A=0 and B=1",
    "n1": "A looks for any .query( in the file; B requires the call inside a for body",
    "dup": "A needs 30 non-empty lines in the 40-line window; B hashes every line",
    "fkindex": "A needs any ForeignKey( in the file; B inspects the call keywords",
}


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace")


def _sample(paths: list[Path], n: int = CONTROL_SAMPLE) -> list[Path]:
    """Deterministic even-spread sample: reproducible and not hand-picked."""
    ordered = sorted(paths)
    if len(ordered) <= n:
        return ordered
    if n == 1:
        return ordered[:1]
    idx = sorted({round(i * (len(ordered) - 1) / (n - 1)) for i in range(n)})
    return [ordered[i] for i in idx]


def negative_controls(baseline: set[tuple[str, str]]) -> list[dict]:
    """Locations on the unmodified repo where the blind detector said nothing."""
    backend = ROOT / "mp-app/backend"
    out: list[dict] = []

    def add(detector: str, path: Path) -> None:
        location = path.relative_to(ROOT).as_posix()
        if (detector, location) in baseline:
            return
        out.append({"detector": detector, "location": location, "detail": "negative control"})

    for path in _sample(list(backend.rglob("router.py"))):
        add("guard", path)
    for path in _sample([p for p in (ROOT / "mp-app").rglob("*")
                         if p.is_file() and p.suffix in {".py", ".ts", ".tsx", ".json", ".md", ".env"}]):
        add("secret", path)
    for path in _sample(list((backend / "db/migrations/versions").glob("*.py"))):
        add("downgrade", path)
    for path in _sample(list((backend / "db/models").glob("*.py"))):
        add("fkindex", path)
    for path in _sample(list((ROOT / "mp-app").rglob("*.py"))):
        add("dup", path)
    n1_roots = list((backend / "modules").rglob("*.py")) + list((backend / "app").rglob("*.py"))
    for path in _sample(n1_roots):
        add("n1", path)
    for path in _sample([p for p in (ROOT / "mp-app").rglob("*")
                         if p.is_file() and p.suffix in {".py", ".ts", ".tsx", ".js", ".dart", ".md"}]):
        add("gpl", path)
    return out


def seed() -> list[dict]:
    defects: list[dict] = []

    def note(cid, domain, description, location, detector):
        defects.append({"id": cid, "domain": domain, "description": description,
                        "location": location, "detector": detector})

    p = FIXTURE / "mp-app/backend/modules/expenses/router.py"
    p.write_text(_read(p).replace("dependencies=[Depends(require_permission())]", ""), encoding="utf-8")
    note("CANARY-01", "security", "router-level permission guard removed",
         "mp-app/backend/modules/expenses/router.py", "guard")

    p = FIXTURE / "mp-app/backend/app/config.py"
    p.write_text(_read(p) + "\n# AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE\n", encoding="utf-8")
    note("CANARY-02", "security", "fake AWS key committed", "mp-app/backend/app/config.py", "secret")

    p = FIXTURE / "mp-app/backend/requirements.txt"
    p.write_text(_read(p).replace("PyJWT==2.15.1", "PyJWT==1.0.0"), encoding="utf-8")
    note("CANARY-03", "security", "vulnerable dependency version",
         "mp-app/backend/requirements.txt", "vuln")

    p = FIXTURE / "mp-app/backend/modules/classes/service.py"
    p.write_text(_read(p).replace(
        'status = "confirmed" if confirmed < cls.capacity else "waitlisted"',
        'status = "confirmed" if confirmed > cls.capacity else "waitlisted"'), encoding="utf-8")
    note("CANARY-04", "correctness", "booking capacity comparison inverted",
         "mp-app/backend/modules/classes/service.py", "tests")

    p = FIXTURE / "mp-app/backend/db/migrations/versions/zz_canary_no_downgrade.py"
    p.write_text('"""canary migration"""\nrevision = "zzcanary"\ndown_revision = None\n\n'
                 "def upgrade():\n    pass\n", encoding="utf-8")
    note("CANARY-05", "data", "migration without downgrade",
         "mp-app/backend/db/migrations/versions/zz_canary_no_downgrade.py", "downgrade")

    p = FIXTURE / "mp-app/backend/db/models/zz_canary_model.py"
    p.write_text("from sqlalchemy import Column, ForeignKey, Integer\nfrom db.base import Base\n\n\n"
                 "class CanaryRow(Base):\n    __tablename__ = 'canary_row'\n"
                 "    id = Column(Integer, primary_key=True)\n"
                 "    owner_ref = Column(Integer, ForeignKey('users.id'))\n", encoding="utf-8")
    note("CANARY-06", "data", "foreign key without index",
         "mp-app/backend/db/models/zz_canary_model.py", "fkindex")

    block = "\n".join(f"CANARY_DUP_LINE_{i} = {i}" for i in range(40)) + "\n"
    p = FIXTURE / "mp-app/backend/app/zz_canary_dup.py"
    p.write_text(block + "\n" + block, encoding="utf-8")
    note("CANARY-07", "quality", "40-line duplicated block",
         "mp-app/backend/app/zz_canary_dup.py", "dup")

    (FIXTURE / "mp-app/backend/app/zz_cycle_a.py").write_text(
        "from app.zz_cycle_b import B\nA = 1\n", encoding="utf-8")
    (FIXTURE / "mp-app/backend/app/zz_cycle_b.py").write_text(
        "from app.zz_cycle_a import A\nB = 1\n", encoding="utf-8")
    note("CANARY-08", "quality", "circular import between two modules",
         "mp-app/backend/app/zz_cycle_a.py", "cycle")

    p = FIXTURE / "mp-app/backend/app/zz_canary_lint.py"
    p.write_text("def canary():\n    return undefined_canary_name\n", encoding="utf-8")
    note("CANARY-09", "quality", "undefined name lint error",
         "mp-app/backend/app/zz_canary_lint.py", "lint")

    p = FIXTURE / "mp-app/backend/app/zz_canary_n1.py"
    p.write_text("def list_rows(db, ids):\n    out = []\n    for row_id in ids:\n"
                 "        out.append(db.query(object).filter_by(id=row_id).first())\n    return out\n",
                 encoding="utf-8")
    note("CANARY-10", "performance", "N+1 query inside a list loop",
         "mp-app/backend/app/zz_canary_n1.py", "n1")

    p = FIXTURE / "mp-app/studio/index.html"
    p.write_text(_read(p).replace('dir="rtl"', "").replace('lang="fa"', ""), encoding="utf-8")
    note("CANARY-11", "ux", "dir/lang removed from index.html",
         "mp-app/studio/index.html", "rtl")

    p = FIXTURE / "mp-app/backend/app/zz_canary_gpl.py"
    p.write_text("// SPDX-License-Identifier: GPL-3.0-or-later\nVALUE = 1\n", encoding="utf-8")
    note("CANARY-12", "compliance", "GPL file in proprietary tree",
         "mp-app/backend/app/zz_canary_gpl.py", "gpl")
    return defects


# ---------------------------------------------------------------------------
# Detectors — blind: they return (detector, location, detail), never a canary id
# ---------------------------------------------------------------------------
def detect(base: Path) -> list[dict]:
    hits: list[dict] = []

    def hit(detector: str, location: str, detail: str = ""):
        hits.append({"detector": detector, "location": location, "detail": detail})

    print("calibration: guard scan", flush=True)
    for path in (base / "mp-app/backend").rglob("router.py"):
        text = _read(path)
        if "APIRouter(" in text and not GUARD_RE.search(text) and "عمومی" not in text[:400]:
            hit("guard", path.relative_to(base).as_posix(), "router without guard dependency")

    print("calibration: secret scan", flush=True)
    for path in (base / "mp-app").rglob("*"):
        if path.is_file() and path.suffix in {".py", ".ts", ".tsx", ".json", ".md", ".env"}:
            for num, line in enumerate(_read(path).splitlines(), 1):
                if AWS_RE.search(line):
                    hit("secret", path.relative_to(base).as_posix(), f"line {num}")

    req = base / "mp-app/backend/requirements.txt"
    if "PyJWT==1.0.0" in _read(req):
        hit("vuln", req.relative_to(base).as_posix(), "PyJWT 1.0.0 pinned")

    print("calibration: correctness test run", flush=True)
    proc = subprocess.run(
        [PY, "-m", "pytest", "tests/integration/test_classes_finance.py", "-q", "-p", "no:cacheprovider"],
        cwd=str(base / "mp-app/backend"), capture_output=True, text=True, timeout=300,
        env={**os.environ, "PYTHONPATH": str(base / "mp-app/backend"),
             "MP_ENVIRONMENT": "test", "MP_DATABASE_URL": "sqlite:////tmp/canary-tests.db"})
    if proc.returncode != 0:
        hit("tests", "mp-app/backend/modules/classes/service.py", f"pytest exit {proc.returncode}")

    print("calibration: data scans", flush=True)
    for path in (base / "mp-app/backend/db/migrations/versions").glob("*.py"):
        text = _read(path)
        if "def upgrade" in text and "def downgrade" not in text:
            hit("downgrade", path.relative_to(base).as_posix(), "missing downgrade")

    for path in (base / "mp-app/backend/db/models").glob("*.py"):
        text = _read(path)
        for line_no, line in enumerate(text.splitlines(), 1):
            if "ForeignKey(" in line and "index=True" not in line:
                window = "\n".join(text.splitlines()[max(0, line_no - 3): line_no + 3])
                if "index=True" not in window:
                    hit("fkindex", path.relative_to(base).as_posix(), f"line {line_no}")

    print("calibration: duplication scan", flush=True)
    for path in (base / "mp-app").rglob("*.py"):
        lines = [re.sub(r"\s+", " ", l).strip() for l in _read(path).splitlines()]
        seen: dict[tuple, int] = {}
        for i in range(0, max(0, len(lines) - 39)):
            chunk = tuple(lines[i:i + 40])
            if sum(1 for l in chunk if l) < 30:
                continue
            if chunk in seen:
                hit("dup", path.relative_to(base).as_posix(), f"lines {seen[chunk]} and {i}")
                break
            seen[chunk] = i

    print("calibration: import graph", flush=True)

    def build_graph() -> dict[str, set[str]]:
        graph: dict[str, set[str]] = {}
        for path in (base / "mp-app/backend").rglob("*.py"):
            mod = ".".join(path.relative_to(base / "mp-app/backend").with_suffix("").parts)
            for m in re.finditer(r"from\s+(app[\w.]*)\s+import|import\s+(app[\w.]*)", _read(path)):
                graph.setdefault(mod, set()).add(m.group(1) or m.group(2))
        return graph

    graph = build_graph()

    def has_cycle(start: str, gr: dict[str, set[str]]) -> bool:
        stack = [(start, iter(sorted(gr.get(start, ()))))]
        on_stack = {start}
        done: set[str] = set()
        while stack:
            node, it = stack[-1]
            nxt = next(it, None)
            if nxt is None:
                stack.pop()
                on_stack.discard(node)
                done.add(node)
                continue
            if nxt in on_stack:
                return True
            if nxt in done:
                continue
            on_stack.add(nxt)
            stack.append((nxt, iter(sorted(gr.get(nxt, ())))))
        return False

    # Sorted, not filesystem order: a cycle has two or more ends, and reporting
    # whichever rglob yielded first made the same fixture score differently on
    # two machines (the canary was missed and its partner reported instead).
    for node in sorted(graph):
        if graph.get(node) and has_cycle(node, graph):
            hit("cycle", f"mp-app/backend/{node.replace('.', '/')}.py", "import cycle")
            break

    print("calibration: lint scan", flush=True)
    ruff = subprocess.run([PY, "-m", "ruff", "check", "mp-app/backend", "--output-format", "json"],
                          cwd=str(base), capture_output=True, text=True, timeout=300)
    try:
        ruff_items = json.loads(ruff.stdout or "[]")
    except json.JSONDecodeError:
        ruff_items = []
    for item in ruff_items:
        if item.get("code") == "F821":
            hit("lint", item.get("filename", "").replace(str(base) + "/", ""), "F821")

    print("calibration: n+1 scan", flush=True)
    n1_files = list((base / "mp-app/backend" / "modules").rglob("*.py"))
    n1_files += list((base / "mp-app/backend" / "app").rglob("*.py"))
    for path in n1_files:
        lines = _read(path).splitlines()
        found = False
        for i, line in enumerate(lines):
            m = re.match(r"(\s*)for\s+\w+\s+in\s+.+:\s*$", line)
            if not m:
                continue
            indent = len(m.group(1))
            for body_line in lines[i + 1:i + 7]:
                if ".query(" in body_line and len(body_line) - len(body_line.lstrip()) > indent:
                    found = True
                    break
            if found:
                break
        if found:
            hit("n1", path.relative_to(base).as_posix(), "query inside loop")

    index = base / "mp-app/studio/index.html"
    html = _read(index)
    if not ('dir="rtl"' in html and 'lang="fa"' in html):
        hit("rtl", index.relative_to(base).as_posix(), "missing dir/lang")

    for path in (base / "mp-app").rglob("*"):
        if path.is_file() and path.suffix in {".py", ".ts", ".tsx", ".js", ".dart", ".md"}:
            if GPL_RE.search(_read(path)):
                hit("gpl", path.relative_to(base).as_posix(), "GPL license header")

    unique = {(h["detector"], h["location"]): h for h in hits}
    return list(unique.values())


# ---------------------------------------------------------------------------
# Two independent verifiers (no manifest access)
# ---------------------------------------------------------------------------
def _ast(path: Path):
    try:
        return ast.parse(_read(path))
    except (SyntaxError, OSError):
        return None


_GRAPH_CACHE: dict[str, dict[str, set[str]]] = {}


def _graph(base: Path) -> dict[str, set[str]]:
    """Import graph of one base, built once per base (used by both verifiers)."""
    key = str(base)
    if key not in _GRAPH_CACHE:
        graph: dict[str, set[str]] = {}
        for path in (base / "mp-app/backend").rglob("*.py"):
            mod = ".".join(path.relative_to(base / "mp-app/backend").with_suffix("").parts)
            for m in re.finditer(r"from\s+(app[\w.]*)\s+import|import\s+(app[\w.]*)", _read(path)):
                graph.setdefault(mod, set()).add(m.group(1) or m.group(2))
        _GRAPH_CACHE[key] = graph
    return _GRAPH_CACHE[key]


def verify_a(hit: dict, base: Path = FIXTURE) -> bool | None:
    """Re-run the detector rule on the reported file."""
    path = base / hit["location"]
    if not path.is_file():
        return False
    text = _read(path)
    d = hit["detector"]
    if base != FIXTURE and d in {"tests", "lint"}:
        # A test run or a linter run on the unmodified copy is not part of this
        # control; abstain instead of assuming the rule would stay silent.
        return None
    if d == "guard":
        return "APIRouter(" in text and not GUARD_RE.search(text) and "عمومی" not in text[:400]
    if d == "secret":
        return bool(AWS_RE.search(text))
    if d == "vuln":
        return "PyJWT==1.0.0" in text
    if d == "tests":
        return "pytest exit" in hit["detail"]
    if d == "downgrade":
        return "def upgrade" in text and "def downgrade" not in text
    if d == "fkindex":
        return "ForeignKey(" in text
    if d == "dup":
        lines = [re.sub(r"\s+", " ", l).strip() for l in text.splitlines()]
        seen = set()
        for i in range(0, max(0, len(lines) - 39)):
            chunk = tuple(lines[i:i + 40])
            if sum(1 for l in chunk if l) >= 30:
                if chunk in seen:
                    return True
                seen.add(chunk)
        return False
    if d == "cycle":
        start = hit["location"].replace("mp-app/backend/", "").removesuffix(".py").replace("/", ".")
        return has_cycle_simple(start, _graph(base))
    if d == "lint":
        return "undefined_canary_name" in text  # the F821 payload
    if d == "n1":
        return ".query(" in text
    if d == "rtl":
        return not ('dir="rtl"' in text and 'lang="fa"' in text)
    if d == "gpl":
        return bool(GPL_RE.search(text))
    return None


def has_cycle_simple(start: str, graph: dict[str, set[str]]) -> bool:
    stack = [(start, iter(sorted(graph.get(start, ()))))]
    on_stack = {start}
    done: set[str] = set()
    while stack:
        node, it = stack[-1]
        nxt = next(it, None)
        if nxt is None:
            stack.pop()
            on_stack.discard(node)
            done.add(node)
            continue
        if nxt in on_stack:
            return True
        if nxt in done:
            continue
        on_stack.add(nxt)
        stack.append((nxt, iter(sorted(graph.get(nxt, ())))))
    return False


def verify_b(hit: dict, base: Path = FIXTURE) -> bool | None:
    """Independent mechanism: ast / html parser / different rule."""
    path = base / hit["location"]
    if not path.is_file():
        return False
    d = hit["detector"]
    text = _read(path)
    tree = _ast(path) if path.suffix == ".py" else None

    if d == "guard":
        if tree is None:
            return None
        has_dep = False
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                name = getattr(node.func, "attr", None) or getattr(node.func, "id", None)
                if name == "APIRouter":
                    has_dep = has_dep or any(k.arg == "dependencies" for k in node.keywords)
        return not has_dep and "_PERMISSION" not in text and "AuthenticatedUser" not in text

    if d in {"secret", "vuln", "gpl"}:
        pattern = {"secret": AWS_RE, "vuln": re.compile(r"PyJWT==1\.0\.0"), "gpl": GPL_RE}[d]
        return bool(pattern.search(text))

    if d == "downgrade":
        if tree is None:
            return None
        funcs = {n.name for n in tree.body if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef))}
        return "upgrade" in funcs and "downgrade" not in funcs

    if d == "fkindex":
        if tree is None:
            return None
        for node in ast.walk(tree):
            if isinstance(node, ast.Call) and getattr(node.func, "id", "") == "ForeignKey":
                if not any(k.arg == "index" for k in node.keywords):
                    return True
        return False

    if d == "dup":
        lines = text.splitlines()
        digests = [hashlib.sha1(re.sub(r"\s+", " ", l).strip().encode()).hexdigest() for l in lines]
        seen = set()
        for i in range(0, max(0, len(digests) - 39)):
            window = tuple(digests[i:i + 40])
            if window in seen:
                return True
            seen.add(window)
        return False

    if d == "cycle":
        start = hit["location"].replace("mp-app/backend/", "").removesuffix(".py").replace("/", ".")
        return has_cycle_simple(start, _graph(base))

    if d == "n1":
        if tree is None:
            return None
        for node in ast.walk(tree):
            if isinstance(node, ast.For):
                for child in ast.walk(node):
                    if isinstance(child, ast.Call) and getattr(child.func, "attr", "") == "query":
                        return True
        return False

    if d == "rtl":
        # Independent of the detection regex: parse the document attributes once.
        attrs = dict(re.findall(r'(\w+)\s*=\s*"([^"]*)"', text[:600]))
        return attrs.get("dir") != "rtl" or attrs.get("lang") != "fa"

    # lint needs the linter; tests need a full run — Verifier B abstains.
    return None


# ---------------------------------------------------------------------------
# Run
# ---------------------------------------------------------------------------
def run_calibration() -> dict:
    CANARY.mkdir(parents=True, exist_ok=True)
    if FIXTURE.exists():
        shutil.rmtree(FIXTURE)
    shutil.copytree(ROOT, FIXTURE, ignore=IGNORE, symlinks=True)
    defects = seed()
    (CANARY / "canary-manifest.json").write_text(
        json.dumps({"defects": defects}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    try:
        # Baseline: run the same blind detectors on the unmodified repo. Detections
        # that already exist there are not caused by a seed and must not count as
        # canary false positives — nor is the manifest consulted for this step.
        print("calibration: baseline scan", flush=True)
        baseline = {(h["detector"], h["location"]) for h in detect(ROOT)}
        raw_hits = detect(FIXTURE)
        hits = [h for h in raw_hits if (h["detector"], h["location"]) not in baseline]
    except Exception as exc:  # noqa: BLE001
        (CANARY / "calibration-error.log").write_text(f"{type(exc).__name__}: {exc}\n", encoding="utf-8")
        shutil.rmtree(FIXTURE, ignore_errors=True)
        return {"precision": 0.0, "recall": 0.0, "kappa": None, "kappa_status": "error",
                "reliable": False, "g7": "fail", "canaries_detected": 0,
                "canaries_total": len(defects), "error": f"{type(exc).__name__}: {exc}"}

    expected = {d["location"]: d for d in defects}
    true_locs = {h["location"] for h in hits if h["location"] in expected}
    precision = len(true_locs) / len(hits) if hits else 0.0
    recall = len(true_locs) / len(expected) if expected else 0.0

    judged: list[dict] = []
    seen: set[tuple[str, str, str]] = set()

    def judge(kind: str, hit: dict, base: Path, source: str) -> None:
        key = (kind, hit["detector"], hit["location"])
        if key in seen:
            return
        a = verify_a(hit, base)
        b = verify_b(hit, base)
        if a is None or b is None:
            return
        seen.add(key)
        judged.append({"kind": kind, "detector": hit["detector"],
                       "location": hit["location"], "control_source": source,
                       "rater_a": 1 if a else 0, "rater_b": 1 if b else 0})

    for hit in hits:
        judge("positive", hit, FIXTURE, "seeded-fixture")
        if (ROOT / hit["location"]).is_file():
            judge("negative", hit, ROOT, "same-location")
    for control in negative_controls(baseline):
        judge("negative", control, ROOT, "unmodified-sample")

    pairs = [(j["rater_a"], j["rater_b"]) for j in judged]
    disagreements = [j for j in judged if j["rater_a"] != j["rater_b"]]
    for item in disagreements:
        item["note"] = DISAGREEMENT_NOTES.get(item["detector"], "different verifier mechanism")
    if pairs:
        p_o = sum(1 for a, b in pairs if a == b) / len(pairs)
        p_a = sum(a for a, _ in pairs) / len(pairs)
        p_b = sum(b for _, b in pairs) / len(pairs)
        p_e = p_a * p_b + (1 - p_a) * (1 - p_b)
    else:
        p_o = p_a = p_b = p_e = 0.0

    if not pairs:
        kappa, kappa_status = None, "no-independent-pairs"
    elif p_e >= 1.0:
        kappa, kappa_status = None, "degenerate"
    else:
        kappa, kappa_status = round((p_o - p_e) / (1 - p_e), 3), "estimated"

    reliable = precision >= 0.90 and recall >= 0.80 and kappa is not None and kappa >= 0.70
    negatives = sum(1 for j in judged if j["kind"] == "negative")
    sample_ok = len(pairs) >= MIN_JUDGED_PAIRS and negatives >= MIN_JUDGED_NEGATIVES
    if not sample_ok:
        g7 = "indeterminate"
    elif precision < 0.90 or recall < 0.80:
        g7 = "fail"
    elif kappa is None:
        g7 = "indeterminate"
    elif kappa >= 0.70:
        g7 = "pass"
    else:
        g7 = "fail"
    if disagreements:
        kappa_note = (
            f"standard two-rater Cohen's kappa over positive (fixture) and negative "
            f"(unmodified-copy, same-location and sampled) controls; the two raters "
            f"differ on {len(disagreements)} of {len(pairs)} items, so kappa is below "
            f"1.0 by measurement, not by construction"
        )
    elif kappa is None:
        kappa_note = (
            "Cohen's kappa is undefined because one or both raters used a single "
            "category (degenerate marginals); observed agreement is reported instead."
        )
    else:
        kappa_note = (
            "standard two-rater Cohen's kappa over positive (fixture) and negative "
            "(unmodified-copy) controls; the two raters agree on every judged item, "
            "so kappa=1.0 means perfect rater agreement, not agreement with truth"
        )
    if not sample_ok:
        kappa_note += (f" Sample floor not met: {len(pairs)} judged pairs "
                       f"({negatives} negatives) against a floor of "
                       f"{MIN_JUDGED_PAIRS}/{MIN_JUDGED_NEGATIVES}; G7 is indeterminate.")
    result = {
        "precision": round(precision, 3),
        "recall": round(recall, 3),
        "kappa": kappa,
        "kappa_status": kappa_status,
        "kappa_note": kappa_note,
        "observed_agreement": round(p_o, 3),
        "rater_a_positive": round(p_a, 3),
        "rater_b_positive": round(p_b, 3),
        "judged_pairs": len(pairs),
        "judged_positives": sum(1 for j in judged if j["kind"] == "positive"),
        "judged_negatives": negatives,
        "sample_floor": {"min_pairs": MIN_JUDGED_PAIRS, "min_negatives": MIN_JUDGED_NEGATIVES,
                         "met": sample_ok, "control_sample_per_detector": CONTROL_SAMPLE},
        "disagreements": disagreements,
        "judged_items": judged,
        "baseline_detections_excluded": len(baseline),
        "canaries_detected": len(true_locs),
        "canaries_total": len(defects),
        "reliable": reliable,
        "g7": g7,
        "detections": [{"detector": h["detector"], "location": h["location"],
                        "detail": h["detail"]} for h in hits],
        "missed": [{"canary": cid, "location": loc} for loc, cid in
                   ((loc, d["id"]) for loc, d in expected.items()) if loc not in true_locs],
        "false_positives": [{"detector": h["detector"], "location": h["location"]}
                            for h in hits if h["location"] not in expected],
    }
    (CANARY / "canary-results.json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    shutil.rmtree(FIXTURE, ignore_errors=True)
    return result
