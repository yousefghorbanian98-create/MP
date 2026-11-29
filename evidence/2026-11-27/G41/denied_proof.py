#!/usr/bin/env python3
"""G41 — اثبات «نقش غیرمجاز» برای operationهایی که در artifact قدیمی نیستند.

# چرا این فایل

`scripts/inv09_acceptance.py` ستون «اثبات نقش غیرمجاز» را از
`docs/MuscleParadise/audit/evidence/after/contract-matrix-raw.json` می‌خواند که در
۲۰۲۶-۱۱-۲۱ با یک kit بیرونی ساخته شده و مولدش در مخزن نیست. دور ۲۴ سه مسیر
پوش اضافه کرد (G41) که در آن artifact وجود ندارند ⇒ INV-09 برایشان «اثبات
ندارد» می‌داد، و این پیام **درست** بود: بدون درخواست واقعی، ادعای «۴۰۳ می‌گیرد»
بی‌شاهد است.

راه‌حل، دست‌کاری artifact قدیمی نیست (تاریخ‌دار است و باید همان بماند). این اسکریپت
همان سنجش را **امروز** انجام می‌دهد و نتیجه را در یک فایل شاهد تازه می‌نویسد.
INV-09 هر دو فایل را می‌خواند.

# چه چیزی می‌سنجد

برای هر operation که در artifact قدیمی نیست، با یک نشست واقعی به‌ازای هر شش نقش
یک درخواست HTTP می‌فرستد و کد وضعیت را ثبت می‌کند. `denied` یعنی ۴۰۱/۴۰۳.

# چه چیزی اثبات نمی‌کند

بدنهٔ پاسخ، مالکیت سطری، یا مجوز شخصی را نمی‌سنجد — همان محدودیت INV-09.

اجرا (از ریشهٔ مخزن):

    python3 evidence/2026-11-27/G41/denied_proof.py
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
BACKEND = ROOT / "mp-app" / "backend"
OUT = Path(__file__).resolve().parent / "denied-proof.json"
STALE_MATRIX = (
    ROOT
    / "docs"
    / "MuscleParadise"
    / "audit"
    / "evidence"
    / "after"
    / "contract-matrix-raw.json"
)
ROLES = ("member", "coach", "reception", "manager", "admin", "super_admin")


def _covered_ops() -> set[tuple[str, str]]:
    if not STALE_MATRIX.is_file():
        return set()
    data = json.loads(STALE_MATRIX.read_text(encoding="utf-8"))
    return {
        (row["method"].upper(), row["path"]) for row in data["rows"] if "method" in row
    }


def main() -> int:
    sys.path.insert(0, str(BACKEND))
    os.environ.setdefault("MP_ENVIRONMENT", "development")
    os.environ.setdefault("MP_ALLOW_IMPLICIT_DEV", "true")
    os.environ.setdefault("MP_DATABASE_URL", "sqlite:////tmp/g41-denied-proof.db")

    for stale in (Path("/tmp/g41-denied-proof.db"),):
        stale.unlink(missing_ok=True)

    from fastapi.testclient import TestClient

    from app.config import settings
    from app.main import create_app
    from db.base import init_db, reset_engine

    reset_engine()
    init_db()
    client = TestClient(create_app())
    covered = _covered_ops()

    routes = json.loads((BACKEND / "api" / "routes.json").read_text(encoding="utf-8"))
    targets = [
        (op["method"].upper(), op["path"])
        for op in routes["operations"]
        if (op["method"].upper(), op["path"]) not in covered
    ]

    from tests.integration._actors import create_session_actor

    headers_by_role = {role: create_session_actor(role)["headers"] for role in ROLES}
    rows: list[dict] = []
    for method, path in targets:
        # مسیر با پارامتر: پارامتر با ۱ پر می‌شود تا درخواست به validation نرسد.
        url = "/".join(
            "1" if segment.startswith("{") else segment for segment in path.split("/")
        )
        for role, headers in headers_by_role.items():
            body = {} if method in {"POST", "PATCH", "PUT"} else None
            response = client.request(method, url, headers=headers, json=body)
            denied = response.status_code in (401, 403)
            rows.append(
                {
                    "pass_": "g41-denied-proof",
                    "method": method,
                    "path": path,
                    "url": url,
                    "role": role,
                    "status": response.status_code,
                    "classification": "denied" if denied else "reached",
                    "body_head": (response.text or "")[:120],
                }
            )

    sha = subprocess.run(  # noqa: S603 - فقط خواندن SHA
        ["git", "rev-parse", "HEAD"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    ).stdout.strip()
    payload = {
        "generated_at": datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source_sha": sha,
        "environment": settings.environment,
        "records": len(rows),
        "targets": [f"{m} {p}" for m, p in targets],
        "rows": rows,
    }
    OUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )
    print(
        f"WROTE {OUT.relative_to(ROOT)} ({len(rows)} records, {len(targets)} ops, sha={sha[:10]})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
