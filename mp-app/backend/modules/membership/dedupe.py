"""F10-09 — تشخیص و ادغام عضو تکراری با لاگ ممیزی.

# قاعده‌ها

- تشخیص: عضوهایی که «نام نرمال‌شده» و «جنسیت» یکسان دارند یک گروه می‌سازند.
  نرمال‌سازی عربی/فارسی (ي→ی، ك→ک، حذف نیم‌فاصله/اعراب/فاصلهٔ اضافه) را
  یکی می‌کند تا «علي  رضايي» و «علی رضایی» تکراری دیده شوند.
- ادغام: فقط `manager`/`admin`/`super_admin` (در روتر) و فقط حساب `member`.
  همهٔ ردیف‌های وابسته به عضو تکراری به عضو اصلی منتقل می‌شوند؛ ردیف‌های
  ناسازگار با قید یکتا (مثلاً رزرو همان کلاس) حذف و در خروجی گزارش می‌شوند.
  سپس عضو و کاربر تکراری حذف می‌شوند.
- هر ادغام یک ردیف `AuditLog` با `action="member_merge"` می‌سازد (غیرقابل‌حذف).
- همه‌چیز در یک تراکنش است؛ خطا ← rollback.
"""

from __future__ import annotations

import json
import re
from datetime import UTC, datetime
from typing import Any

import sqlalchemy as sa
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.errors import ApiError, NotFoundError
from db.base import Base
from db.models import AuditLog, Member, User

RULE_VERSION = "member-dedupe-1.0"
MATCH_REASON = "same_normalized_name_and_gender"

_PERSIAN_TRANS = str.maketrans(
    {
        "ي": "ی",
        "ى": "ی",
        "ك": "ک",
        "ة": "ه",
        "ۀ": "ه",
        "أ": "ا",
        "إ": "ا",
        "آ": "ا",
        "ٱ": "ا",
    }
)
_STRIP = re.compile(r"[\u064B-\u065F\u0670\u0640\u200c\u200d\u200e\u200f\ufeff]")
_SPACES = re.compile(r"\s+")

# جدول‌هایی که ردیف‌های کاربر تکراری در آن‌ها حذف می‌شوند، نه منتقل.
_USER_ROWS_TO_DELETE = frozenset({"refresh_tokens", "phone_change_challenges", "admin_permissions"})


def normalize_name(name: str | None) -> str:
    text = (name or "").translate(_PERSIAN_TRANS)
    text = _STRIP.sub("", text)
    text = _SPACES.sub(" ", text).strip().lower()
    return text


def _member_tables() -> list[Any]:
    tables: list[Any] = []
    for table in Base.metadata.sorted_tables:
        if table.name == "members":
            continue
        if any(
            fk.column.table.name == "members" and fk.column.name == "id"
            for col in table.columns
            for fk in col.foreign_keys
        ):
            tables.append(table)
    return tables


# ستون‌هایی که ارجاع تاریخی‌اند و منتقل نمی‌شوند؛ اگر ردیفی داشته باشند کاربر
# تکراری به‌جای حذف فیزیکی، آرشیو (غیرفعال) می‌شود.
_USER_HISTORICAL_COLUMNS = frozenset({("audit_logs", "actor_user_id")})


def _user_ref_columns() -> list[tuple[Any, str]]:
    refs: list[tuple[Any, str]] = []
    for table in Base.metadata.sorted_tables:
        if table.name in ("members",) or table.name in _USER_ROWS_TO_DELETE:
            continue
        for col in table.columns:
            if (table.name, col.name) in _USER_HISTORICAL_COLUMNS:
                continue
            if any(
                fk.column.table.name == "users" and fk.column.name == "id"
                for fk in col.foreign_keys
            ):
                refs.append((table, col.name))
    return refs


def _remaining_user_refs(db: Session, user_id: int) -> dict[str, int]:
    """ارجاع‌های باقی‌ماندهٔ کاربر (پس از انتقال) که مانع حذف فیزیکی‌اند."""
    remaining: dict[str, int] = {}
    for table in Base.metadata.sorted_tables:
        if table.name in ("members", "users"):
            continue
        for col in table.columns:
            if not any(
                fk.column.table.name == "users" and fk.column.name == "id"
                for fk in col.foreign_keys
            ):
                continue
            count = int(
                db.execute(
                    select(func.count()).select_from(table).where(col == user_id)
                ).scalar_one()
            )
            if count:
                remaining[f"{table.name}.{col.name}"] = count
    return remaining


def _sort_ts(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=UTC)


def find_duplicate_groups(db: Session, *, name: str | None = None) -> dict:
    """گروه‌های عضو با نام نرمال‌شده و جنسیت یکسان را برمی‌گرداند."""
    rows = db.execute(
        select(
            Member.id,
            Member.user_id,
            Member.goal,
            Member.gender,
            Member.birth_date,
            Member.created_at,
            User.full_name,
            User.phone,
            User.is_active,
        )
        .join(User, User.id == Member.user_id)
        .order_by(Member.id)
    ).all()

    needle = normalize_name(name)
    grouped: dict[tuple[str, str], list[Any]] = {}
    for row in rows:
        key = normalize_name(row.full_name)
        if len(key) < 2:
            continue
        if needle and needle not in key:
            continue
        gender = (row.gender or "unknown").strip() or "unknown"
        grouped.setdefault((key, gender), []).append(row)

    candidate_groups = [items for items in grouped.values() if len(items) >= 2]
    candidate_ids = [row.id for items in candidate_groups for row in items]

    counts: dict[str, dict[int, int]] = {"memberships": {}, "checkins": {}, "payments": {}}
    if candidate_ids:
        for label, table_name in (
            ("memberships", "memberships"),
            ("checkins", "checkins"),
            ("payments", "payments"),
        ):
            table = Base.metadata.tables[table_name]
            for member_id, count in db.execute(
                select(table.c.member_id, func.count())
                .where(table.c.member_id.in_(candidate_ids))
                .group_by(table.c.member_id)
            ).all():
                counts[label][int(member_id)] = int(count)

    groups: list[dict] = []
    for (key, gender), items in sorted(grouped.items(), key=lambda pair: pair[0][0]):
        if len(items) < 2:
            continue
        members = [
            {
                "member_id": row.id,
                "user_id": row.user_id,
                "full_name": row.full_name,
                "phone": row.phone,
                "gender": row.gender,
                "goal": row.goal,
                "birth_date": row.birth_date.isoformat() if row.birth_date else None,
                "created_at": row.created_at.isoformat() if row.created_at else None,
                "is_active": bool(row.is_active),
                "memberships": counts["memberships"].get(row.id, 0),
                "checkins": counts["checkins"].get(row.id, 0),
                "payments": counts["payments"].get(row.id, 0),
            }
            for row in items
        ]
        # پیشنهاد: عضوی که بیشترین سابقه (پرداخت/حضور/اشتراک) را دارد؛ تساوی ← کوچک‌ترین شناسه.
        suggested = max(
            members,
            key=lambda m: (m["payments"], m["checkins"], m["memberships"], -m["member_id"]),
        )
        groups.append(
            {
                "match_reason": MATCH_REASON,
                "normalized_name": key,
                "gender": gender,
                "suggested_primary_member_id": suggested["member_id"],
                "members": members,
            }
        )

    return {
        "rule_version": RULE_VERSION,
        "generated_at": datetime.now(UTC).isoformat(),
        "scanned_members": len(rows),
        "group_count": len(groups),
        "groups": groups,
    }


def _merge_profile(primary: Member, duplicate: Member) -> list[str]:
    """فیلدهای خالی عضو اصلی را از عضو تکراری پر می‌کند؛ مقدار موجود را عوض نمی‌کند."""
    filled: list[str] = []
    if not (primary.goal or "").strip() and (duplicate.goal or "").strip():
        primary.goal = duplicate.goal
        filled.append("goal")
    if (primary.gender or "unknown") in ("", "unknown") and duplicate.gender in ("male", "female"):
        primary.gender = duplicate.gender
        filled.append("gender")
    if primary.height_cm is None and duplicate.height_cm is not None:
        primary.height_cm = duplicate.height_cm
        filled.append("height_cm")
    if primary.birth_date is None and duplicate.birth_date is not None:
        primary.birth_date = duplicate.birth_date
        filled.append("birth_date")
    if (
        not (primary.emergency_contact or "").strip()
        and (duplicate.emergency_contact or "").strip()
    ):
        primary.emergency_contact = duplicate.emergency_contact
        filled.append("emergency_contact")
    if (primary.constraints or "[]").strip() in ("", "[]") and (
        duplicate.constraints or "[]"
    ).strip() not in (
        "",
        "[]",
    ):
        primary.constraints = duplicate.constraints
        filled.append("constraints")
    return filled


def merge_members(
    db: Session,
    *,
    actor: User,
    primary_member_id: int,
    duplicate_member_id: int,
    reason: str,
) -> dict:
    """عضو تکراری را در عضو اصلی ادغام می‌کند و یک ردیف AuditLog می‌نویسد."""
    reason = (reason or "").strip()
    if len(reason) < 3:
        raise ApiError("دلیل ادغام را بنویسید (دست‌کم ۳ نویسه)", code="reason_required")
    if primary_member_id == duplicate_member_id:
        raise ApiError("عضو اصلی و عضو تکراری باید دو عضو جدا باشند", code="same_member")

    primary = db.get(Member, primary_member_id)
    if primary is None:
        raise NotFoundError("عضو اصلی یافت نشد")
    duplicate = db.get(Member, duplicate_member_id)
    if duplicate is None:
        raise NotFoundError("عضو تکراری یافت نشد")
    primary_user = db.get(User, primary.user_id)
    duplicate_user = db.get(User, duplicate.user_id)
    if primary_user is None or duplicate_user is None:
        raise NotFoundError("کاربر عضو یافت نشد")
    if primary_user.role != "member" or duplicate_user.role != "member":
        raise ApiError(
            "فقط حساب عضو عادی را می‌توان ادغام کرد؛ حساب کارکنان ادغام نمی‌شود",
            code="not_member_account",
        )

    moved: dict[str, int] = {}
    dropped: dict[str, int] = {}
    user_refs_moved: dict[str, int] = {}
    dup_id = duplicate.id
    prim_id = primary.id
    dup_uid = duplicate_user.id
    prim_uid = primary_user.id

    try:
        filled = _merge_profile(primary, duplicate)

        for table in _member_tables():
            name = table.name
            cols = {c.name for c in table.columns}

            if name == "face_templates":
                # یک قالب چهره برای هر عضو: اگر عضو اصلی قالب دارد، قالب تکراری حذف می‌شود.
                has_primary = db.execute(
                    select(func.count()).select_from(table).where(table.c.member_id == prim_id)
                ).scalar_one()
                if has_primary:
                    result = db.execute(sa.delete(table).where(table.c.member_id == dup_id))
                    if result.rowcount:
                        dropped[name] = int(result.rowcount)
                    continue

            if name == "class_bookings":
                # قید یکتا (class_id, member_id): برای هر کلاس یک ردیف می‌ماند.
                # اولویت confirmed > waitlisted > cancelled؛ در اولویت برابر، ردیفی که
                # زودتر ساخته شده (جایگاه صف انتظار) می‌ماند و تساوی ← ردیف عضو اصلی.
                primary_rows = {
                    row.class_id: (row.id, row.status, row.created_at)
                    for row in db.execute(
                        select(
                            table.c.id, table.c.class_id, table.c.status, table.c.created_at
                        ).where(table.c.member_id == prim_id)
                    ).all()
                }
                duplicate_rows = {
                    row.class_id: (row.id, row.status, row.created_at)
                    for row in db.execute(
                        select(
                            table.c.id, table.c.class_id, table.c.status, table.c.created_at
                        ).where(table.c.member_id == dup_id)
                    ).all()
                }
                priority = {"confirmed": 3, "waitlisted": 2, "cancelled": 1}
                for class_id in sorted(set(primary_rows) & set(duplicate_rows)):
                    p_id, p_status, p_created = primary_rows[class_id]
                    d_id, d_status, d_created = duplicate_rows[class_id]
                    p_rank = priority.get(p_status, 0)
                    d_rank = priority.get(d_status, 0)
                    if d_rank > p_rank or (
                        d_rank == p_rank
                        and d_status == "waitlisted"
                        and d_created is not None
                        and (p_created is None or _sort_ts(d_created) < _sort_ts(p_created))
                    ):
                        # ردیف عضو تکراری بهتر است: ردیف عضو اصلی حذف و ردیف تکراری منتقل می‌شود.
                        db.execute(sa.delete(table).where(table.c.id == p_id))
                        dropped[name] = dropped.get(name, 0) + 1
                    else:
                        db.execute(sa.delete(table).where(table.c.id == d_id))
                        dropped[name] = dropped.get(name, 0) + 1

            if name == "payments" and "idempotency_key" in cols:
                # کلید idempotency یکتاست: کلید تکراریِ برخوردی فقط خالی می‌شود (پرداخت حذف نمی‌شود).
                duplicate_keys = set(
                    db.scalars(
                        select(table.c.idempotency_key).where(
                            table.c.member_id == dup_id,
                            table.c.idempotency_key.is_not(None),
                        )
                    ).all()
                )
                if duplicate_keys:
                    primary_keys = set(
                        db.scalars(
                            select(table.c.idempotency_key).where(
                                table.c.member_id == prim_id,
                                table.c.idempotency_key.is_not(None),
                            )
                        ).all()
                    )
                    for key in sorted(duplicate_keys & primary_keys):
                        db.execute(
                            sa.update(table)
                            .where(
                                table.c.member_id == dup_id,
                                table.c.idempotency_key == key,
                            )
                            .values(idempotency_key=None)
                        )

            result = db.execute(
                sa.update(table).where(table.c.member_id == dup_id).values(member_id=prim_id)
            )
            if result.rowcount:
                moved[name] = int(result.rowcount)

        # ردیف‌های کاربر تکراری که نباید منتقل شوند (نشست‌ها/رضایت ابطال‌شده/مجوزها).
        for table_name in sorted(_USER_ROWS_TO_DELETE):
            table = Base.metadata.tables[table_name]
            result = db.execute(sa.delete(table).where(table.c.user_id == dup_uid))
            if result.rowcount:
                dropped[table_name] = int(result.rowcount)

        # بقیهٔ ارجاع‌های کاربر (پیام، اندازه‌گیری و…) به کاربر اصلی منتقل می‌شوند.
        # actor_user_id لاگ‌های ممیزی تاریخی دست‌نخورده می‌ماند (سند تاریخی جعل نمی‌شود).
        for table, col_name in _user_ref_columns():
            if table.name == "members":
                continue
            result = db.execute(
                sa.update(table).where(table.c[col_name] == dup_uid).values({col_name: prim_uid})
            )
            if result.rowcount:
                user_refs_moved[f"{table.name}.{col_name}"] = int(result.rowcount)

        db.flush()
        db.execute(sa.delete(Member).where(Member.id == dup_id))
        # اگر کاربر تکراری هنوز ارجاع تاریخی دارد (مثلاً actor لاگ ممیزی)، حذف فیزیکی
        # با FK سازگار نیست: حساب به‌جای حذف، غیرفعال/آرشیو می‌شود.
        historical_refs = _remaining_user_refs(db, dup_uid)
        archived = bool(historical_refs)
        if archived:
            db.execute(sa.update(User).where(User.id == dup_uid).values(is_active=False))
        else:
            db.execute(sa.delete(User).where(User.id == dup_uid))

        log = AuditLog(
            actor_user_id=actor.id,
            action="member_merge",
            entity_type="member",
            entity_id=prim_id,
            detail=json.dumps(
                {
                    "rule_version": RULE_VERSION,
                    "reason": reason,
                    "primary_member_id": prim_id,
                    "duplicate_member_id": dup_id,
                    "duplicate_user_id": dup_uid,
                    "duplicate_full_name": duplicate_user.full_name,
                    "duplicate_phone": duplicate_user.phone,
                    "duplicate_user_archived": archived,
                    "historical_user_refs": historical_refs,
                    "filled_fields": filled,
                    "moved": moved,
                    "dropped": dropped,
                    "user_refs_moved": user_refs_moved,
                },
                ensure_ascii=False,
            ),
        )
        db.add(log)
        db.commit()
        db.refresh(log)
    except Exception:
        db.rollback()
        raise

    from cache.keys import invalidate_member_caches
    from cache.store import get_cache

    invalidate_member_caches(get_cache(), prim_id)
    invalidate_member_caches(get_cache(), dup_id)

    return {
        "rule_version": RULE_VERSION,
        "primary_member_id": prim_id,
        "merged_member_id": dup_id,
        "merged_user_id": dup_uid,
        "duplicate_user_archived": archived,
        "filled_fields": filled,
        "moved": moved,
        "dropped": dropped,
        "user_refs_moved": user_refs_moved,
        "audit_log_id": log.id,
        "reason": reason,
    }
