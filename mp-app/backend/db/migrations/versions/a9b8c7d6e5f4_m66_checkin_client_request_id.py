"""m66 — کلید idempotency صف چک‌این آفلاین پذیرش (F10-04)

Revision ID: a9b8c7d6e5f4
Revises: e4b7a19c2f30

چرا: پذیرش در قطعی شبکه ورود را محلی صف می‌کند و بعد دوباره می‌فرستد.
بدون کلید یکتا روی `client_request_id`، هر تلاش دوباره یک ردیف چک‌این دوم
می‌ساخت. ایندکس جزئی فقط روی مقادیر غیرNULL است تا ردیف‌های قدیمی (و
چک‌این‌های بدون کلید) دست‌نخورده بمانند.
"""

from __future__ import annotations

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "a9b8c7d6e5f4"
down_revision: str | Sequence[str] | None = "e4b7a19c2f30"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def _has_column() -> bool:
    from sqlalchemy import inspect

    insp = inspect(op.get_bind())
    return "client_request_id" in {c["name"] for c in insp.get_columns("checkins")}


def upgrade() -> None:
    if not _has_column():
        with op.batch_alter_table("checkins") as batch:
            batch.add_column(sa.Column("client_request_id", sa.String(length=64), nullable=True))
    op.create_index(
        "uq_checkins_client_request_id",
        "checkins",
        ["client_request_id"],
        unique=True,
        sqlite_where=sa.text("client_request_id IS NOT NULL"),
        postgresql_where=sa.text("client_request_id IS NOT NULL"),
    )


def downgrade() -> None:
    op.drop_index("uq_checkins_client_request_id", table_name="checkins")
    if _has_column():
        with op.batch_alter_table("checkins") as batch:
            batch.drop_column("client_request_id")
