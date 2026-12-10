#!/usr/bin/env python3
"""SEC-04 — routes.json authorization conformance (spec §Phase 3.4, mandatory).

Compares the committed contract ``mp-app/backend/api/routes.json`` with the
authorization matrix generated from the live FastAPI app. The generator is the
project's own ``scripts/export_routes.py`` (the same module the project's
integration tests use), so this check cannot drift from the implementation.

Checks per operation:
  * route exists in contract and in the app (same method + path);
  * guard labels and effective roles/scopes match;
  * no app operation is missing from the contract (undocumented surface);
  * no contract operation is missing from the app (stale contract).

Writes JSON to the path given by ``--output``. Exit code 0 = conforming,
1 = mismatches, 2 = infrastructure failure (app could not be imported).
Read-only: never writes api/routes.json.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BACKEND = ROOT / "mp-app" / "backend"
CONTRACT = BACKEND / "api" / "routes.json"
ACCESS_FIELDS = ("guards", "scopes", "roles", "always_roles", "anonymous")


def load_generator():
    spec = importlib.util.spec_from_file_location(
        "mp_export_routes", BACKEND / "scripts" / "export_routes.py"
    )
    if spec is None or spec.loader is None:
        raise RuntimeError("cannot load scripts/export_routes.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def operation_key(op: dict) -> str:
    return f"{op['method'].upper()} {op['path']}"


def compare(contract: dict, live: dict) -> list[dict]:
    mismatches: list[dict] = []
    contract_ops = {operation_key(o): o for o in contract.get("operations", [])}
    live_ops = {operation_key(o): o for o in live.get("operations", [])}

    for key in sorted(set(contract_ops) - set(live_ops)):
        mismatches.append(
            {
                "kind": "contract-only",
                "operation": key,
                "severity": "medium",
                "detail": "operation is in routes.json but not enforced by the app",
            }
        )
    for key in sorted(set(live_ops) - set(contract_ops)):
        mismatches.append(
            {
                "kind": "undocumented",
                "operation": key,
                "severity": "medium",
                "detail": "app enforces an operation that routes.json does not document",
            }
        )
    for key in sorted(set(contract_ops) & set(live_ops)):
        for field in ACCESS_FIELDS:
            if contract_ops[key].get(field) != live_ops[key].get(field):
                role_sensitive = field in {"roles", "always_roles", "anonymous", "guards"}
                mismatches.append(
                    {
                        "kind": "access-mismatch",
                        "operation": key,
                        "field": field,
                        "contract": contract_ops[key].get(field),
                        "live": live_ops[key].get(field),
                        "severity": "high" if role_sensitive else "medium",
                        "detail": f"{field} differs between contract and enforcement",
                    }
                )
    return mismatches


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True)
    args = parser.parse_args()

    os.environ.setdefault("MP_ENVIRONMENT", "development")
    os.environ.setdefault("MP_DATABASE_URL", "sqlite:////tmp/mp-audit-routes.db")
    sys.path.insert(0, str(BACKEND))

    try:
        contract = json.loads(CONTRACT.read_text(encoding="utf-8"))
        live = load_generator().collect()
    except Exception as exc:  # infrastructure failure, not a finding
        Path(args.output).write_text(
            json.dumps({"error": f"{type(exc).__name__}: {exc}"}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        return 2

    mismatches = compare(contract, live)
    total = len(live.get("operations", []))
    result = {
        "contract_operations": len(contract.get("operations", [])),
        "live_operations": total,
        "conforming_operations": total - len({m["operation"] for m in mismatches}),
        "total_operations": total,
        "conformance_ratio": round(
            (total - len({m["operation"] for m in mismatches})) / total, 4
        )
        if total
        else 0.0,
        "mismatches": mismatches,
    }
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    Path(args.output).write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return 0 if not mismatches else 1


if __name__ == "__main__":
    raise SystemExit(main())
