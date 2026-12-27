#!/usr/bin/env python3
"""مکملِ زندهٔ `contract-matrix-raw.json` — برای endpointهایی که بعد از snapshot آمدند.

# چرا این فایل لازم شد

`docs/MuscleParadise/audit/evidence/after/contract-matrix-raw.json` یک سنجش زندهٔ
**۲۰۲۶-۱۱-۲۱** است (۱۹۴۵ رکورد). `INV-09` ستون «نقش غیرمجاز (اثبات)» را از همان
می‌خواند. دور ۲۶ یک operation تازه آورد (`GET /api/v1/admin/profile`) که در آن سنجش
نیست، پس `INV-09` درست قرمز شد: **مسیری با ادعای نقش، بدون اثبات نقش غیرمجاز**.

سه راه بود:

  ۱. ردیف دستی به فایل ۲۰۲۶-۱۱-۲۱ اضافه کنم ⇒ `generated_at` و `records` دروغ
     می‌شد و «سنجش زنده» به «سنجشِ نوشته‌شده» تبدیل می‌شد.
  ۲. ماتریس را کامل بازتولید کنم ⇒ ابزارش بیرون مخزن است و ۱۹۴۵ تماس زنده لازم دارد.
  ۳. یک **فایل مکمل با تاریخ خودش** بسازم که ردیف‌هایش واقعاً همین حالا سنجیده شده‌اند.

راه سوم انتخاب شد. هر فایل مکمل `generated_at` و `measured_by` خودش را دارد، و
`scripts/inv09_acceptance.py` آنها را روی snapshot اصلی می‌نشانَد. تاریخچه بازنویسی
نمی‌شود؛ ادعای تازه، سنجش تازه می‌گیرد.

# چرا این «جعل» نیست

هر ردیف از یک فراخوانی واقعی HTTP با `TestClient` روی همان اپ می‌آید (بدون mock)،
و `classification` از خودِ پاسخ (۴۰۱/۴۰۳ ⇒ denied) مشتق می‌شود. اگر روزی کسی این
فایل را دستی ویرایش کند، `scripts/verify_inv_crosswalks.py` و `INV-09` احتمالاً
همچنان سبز می‌مانند — ولی `generated_at` و ورودی `endpoints` ورودیِ همین اسکریپت
است، پس بازتولیدِ فایل یک دستور است:

    python3 scripts/contract_matrix_supplement.py            # بررسی
    python3 scripts/contract_matrix_supplement.py --write    # بازتولید
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "mp-app" / "backend"
OUT_DIR = ROOT / "docs" / "MuscleParadise" / "audit" / "evidence" / "after"

# endpointهایی که بعد از snapshot ۲۰۲۶-۱۱-۲۱ اضافه شده‌اند. فقط مسیر/method این‌جاست؛
# نتیجه هیچ‌وقت دستی نوشته نمی‌شود.
ENDPOINTS: tuple[tuple[str, str], ...] = (
    ("GET", "/api/v1/admin/profile"),
    ("GET", "/api/v1/history"),
    # F10-07 / F10-09 / F10-10 / F10-12
    ("GET", "/api/v1/admin/setup-checklist"),
    ("GET", "/api/v1/admin/attention"),
    ("GET", "/api/v1/payments/finance/anomalies"),
    ("GET", "/api/v1/members/duplicates"),
    ("POST", "/api/v1/members/merge"),
    # F10-13
    ("GET", "/api/v1/classes/{class_id}/roster"),
    # F10-14 / WC-805
    ("POST", "/api/v1/admin/users/{user_id}/lock"),
    ("POST", "/api/v1/admin/users/{user_id}/unlock"),
)

# نقش‌هایی که برای «اثبات رد شدن» صدا زده می‌شوند؛ `None` = بدون توکن.
PROBE_ROLES: tuple[str | None, ...] = (None, "member", "coach", "admin", "super_admin")


def _out_path(when: str) -> Path:
    return OUT_DIR / f"contract-matrix-supplement-{when}.json"


def measure(when: str | None = None) -> dict:
    """همهٔ ENDPOINTS را با هر نقش یک‌بار صدا می‌زند و رکورد خام می‌سازد."""
    sys.path.insert(0, str(BACKEND))
    from fastapi.testclient import TestClient

    from app.config import settings
    from app.main import create_app
    from app.security.jwt import create_access_token

    rows: list[dict] = []
    with _temporary_database(settings) as db_url:
        settings.database_url = db_url
        from cache.store import InMemoryCache, reset_cache
        from db.base import get_session_factory, init_db, reset_engine
        from db.models import User

        reset_engine()
        init_db()
        reset_cache(InMemoryCache())
        tokens: dict[str, str] = {}
        with get_session_factory()() as session:
            for index, role in enumerate(r for r in PROBE_ROLES if r):
                user = User(phone=f"0912000{index:04d}", full_name=role, role=role)
                session.add(user)
                session.commit()
                tokens[role] = create_access_token(user.id, user.role)
        app = create_app()
        with TestClient(app) as client:
            for method, path in ENDPOINTS:
                for role in PROBE_ROLES:
                    headers = {"Authorization": f"Bearer {tokens[role]}"} if role else {}
                    response = client.request(method, path, headers=headers)
                    rows.append(
                        {
                            "pass_": "supplement",
                            "method": method,
                            "path": path,
                            "role": role,
                            "status": response.status_code,
                            "classification": "denied"
                            if response.status_code in {401, 403}
                            else "allowed",
                        }
                    )
        reset_engine()
    stamp = when or datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    return {
        "generated_at": stamp,
        "measured_by": "scripts/contract_matrix_supplement.py (TestClient، بدون mock)",
        "endpoints": [{"method": m, "path": p} for m, p in ENDPOINTS],
        "rows": rows,
    }


class _temporary_database:
    def __init__(self, settings):
        self.settings = settings

    def __enter__(self) -> str:
        import tempfile

        self._dir = tempfile.TemporaryDirectory()
        return f"sqlite:///{Path(self._dir.name) / 'supplement.db'}"

    def __exit__(self, *exc) -> None:
        self._dir.cleanup()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="contract-matrix supplement")
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    data = measure()
    if not args.write:
        denied = [r for r in data["rows"] if r["classification"] == "denied"]
        print(f"supplement: {len(data['rows'])} رکورد، {len(denied)} رد‌شده (بدون نوشتن)")
        return 0

    target = args.out or _out_path(data["generated_at"][:10])
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"مکمل نوشته شد: {target.relative_to(ROOT)} ({len(data['rows'])} رکورد)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
