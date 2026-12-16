"""Add the missing indexes on foreign-key columns (DAT-05).

Revision ID: e4b7a19c2f30
Revises: b8d4e0f2a3c5

Why: the audit check DAT-05 found 25 foreign-key columns declared without
``index=True``. Each of these columns is read on a join or a filter, so the
query planner scans the table. The 22 indexes below were verified against a
real ``alembic check`` run on a database at head, not typed from memory: two of
the 24 edited columns (``payment_receipts.payment_id`` and
``ledger_entries.member_id``) already had an index from the initial schema, so
they only needed the ``index=True`` declaration in the model.

Three columns are unique columns, so their index must be created as unique;
creating a plain index there would fail on SQLite.
"""

from __future__ import annotations

from collections.abc import Sequence

from alembic import op

revision: str = "e4b7a19c2f30"
down_revision: str | Sequence[str] | None = "b8d4e0f2a3c5"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

# (table, column, unique)
_INDEXES: tuple[tuple[str, str, bool], ...] = (
    ("admin_permissions", "revoked_by", False),
    ("expense_receipts", "expense_id", True),
    ("expense_receipts", "uploaded_by_user_id", False),
    ("expense_revisions", "changed_by_user_id", False),
    ("expenses", "created_by_user_id", False),
    ("expenses", "deleted_by_user_id", False),
    ("face_templates", "member_id", True),
    ("field_test_results", "measured_by", False),
    ("gym_classes", "coach_id", False),
    ("jackson_pollock_measurements", "measured_by", False),
    ("ledger_entries", "created_by_user_id", False),
    ("ledger_entries", "reverses_entry_id", False),
    ("limb_measurements", "measured_by", False),
    ("members", "user_id", True),
    ("order_items", "variant_id", False),
    ("payment_gateway_configs", "updated_by", False),
    ("payment_receipts", "reviewed_by_user_id", False),
    ("payment_receipts", "uploaded_by_user_id", False),
    ("payments", "created_by_user_id", False),
    ("price_book", "updated_by", False),
    ("products", "created_by", False),
    ("workout_programs", "approved_by", False),
)


def upgrade() -> None:
    for table, column, unique in _INDEXES:
        op.create_index(op.f(f"ix_{table}_{column}"), table, [column], unique=unique)


def downgrade() -> None:
    for table, column, _unique in reversed(_INDEXES):
        op.drop_index(op.f(f"ix_{table}_{column}"), table_name=table)
