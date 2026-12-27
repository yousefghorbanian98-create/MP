"""روتر admin."""

from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel, Field

from app import deployment
from app.deps import CurrentUser, DbSession, require_permission
from app.errors import ForbiddenError
from modules.admin import service
from modules.admin.schemas import AuditOut, FeatureFlagIn, FeatureFlagOut

_PERMISSION = Depends(require_permission())
# هر درخواستِ admin یک شعبه اعلام می‌کند (پیش‌فرض ۱ ⇒ رفتار امروز تغییر نمی‌کند).
_BRANCH_SCOPE = Depends(deployment.branch_scope)
router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[_PERMISSION, _BRANCH_SCOPE])


@router.get(
    "/profile",
    summary="پروفایل استقرار: small امروز، chain وقتی باشگاه زنجیره‌ای شد (دور ۲۶)",
)
def get_profile(db: DbSession):
    """`G48 DEPLOYMENT_PROFILE` — پروفایل را از پرچم می‌خواند و «چه چیزی مانده» را می‌گوید.

    این endpoint همان «گوشهٔ برنامه» است که مالک خواست: امروز `small` و `ready=true`؛
    روزی که `chain_mode` روشن شود، `required` پر می‌شود و `ready=false` تا سه بند
    انجام شوند — یعنی آپشنال‌ها با رشد باشگاه **خودشان** اجباری می‌شوند.
    """
    return deployment.profile_status(db)


@router.get("/audit", response_model=list[AuditOut], summary="لاگ ممیزی (US-406)")
def list_audit(db: DbSession, action: str | None = Query(None), limit: int = Query(100, le=500)):
    return service.list_audit(db, action=action, limit=limit)


@router.get(
    "/flags", response_model=list[FeatureFlagOut], summary="فهرست همهٔ feature flagها (M46-c1)"
)
def list_flags(db: DbSession):
    return service.list_flags(db)


@router.get("/flags/{key}", response_model=FeatureFlagOut, summary="وضعیت flag")
def get_flag(key: str, db: DbSession):
    return service.get_flag(db, key)


@router.put("/flags", response_model=FeatureFlagOut, summary="تنظیم feature flag (US-405)")
def set_flag(payload: FeatureFlagIn, db: DbSession, user: CurrentUser):
    return service.set_flag(
        db, payload.key, payload.enabled, payload.description, actor_user_id=user.id
    )


from modules.admin.kpis import admin_kpis as _admin_kpis  # noqa: E402


@router.get(
    "/analytics/leaderboards",
    summary="لیدربوردهای مدیریتی: بهترین ورزشکار/بیشترین هزینه/بیشترین مراجعه (M42-c1)",
)
def _leaderboards(
    db: DbSession,
    limit: int = Query(10, ge=1, le=50),
    window_days: int = Query(30, ge=1, le=365),
):
    from modules.admin.analytics import leaderboards

    return leaderboards(db, limit=limit, window_days=window_days)


@router.get("/analytics/churn-risk", summary="ریسک ریزش اعضا — قاعده‌محور با دلیل (M44-c2)")
def _churn_risk(
    db: DbSession, limit: int = Query(20, ge=1, le=100), window_days: int = Query(30, ge=7, le=120)
):
    from modules.admin.analytics import churn_risk

    return churn_risk(db, limit=limit, window_days=window_days)


@router.get("/kpis", summary="KPI های واقعی داشبورد (M29)")
def _kpis(db: DbSession):
    return _admin_kpis(db)


@router.get("/setup-checklist", summary="چک‌لیست راه‌اندازی اولیهٔ باشگاه (F10-10)")
def _setup_checklist(db: DbSession):
    from modules.admin.setup import setup_checklist

    return setup_checklist(db)


@router.get("/attention", summary="کارت‌های «نیازمند توجه» داشبورد کارکنان (F10-12)")
def _attention(db: DbSession):
    from modules.admin.attention import attention_cards

    return attention_cards(db)


# ── M45: دادهٔ واقعی استودیو (جایگزین mock) [finn] ──


@router.get("/attendance", summary="خلاصهٔ حضور باشگاه — سری روزانه (M45-c2)")
def attendance(
    db: DbSession,
    days: int = Query(30, ge=1, le=365, description="بازهٔ روزانه (۱..۳۶۵)"),
):
    from modules.admin.analytics import attendance_summary

    return attendance_summary(db, window_days=days)


@router.get("/checkins", summary="جریان ورودهای اخیر باشگاه (M45-c2)")
def checkins(
    db: DbSession,
    limit: int = Query(50, ge=1, le=200),
):
    from modules.admin.analytics import recent_checkins

    return recent_checkins(db, limit=limit)


@router.get("/members-summary", summary="خلاصهٔ اعضا با وضعیت اشتراک (M45-c1)")
def members_summary(
    db: DbSession,
    limit: int = Query(200, ge=1, le=500),
    q: str | None = Query(
        None, max_length=80, description="جست‌وجوی نام/تلفن — سمت سرور (STAFF-02)"
    ),
):
    from modules.admin.analytics import members_summary as _summary

    return _summary(db, limit=limit, q=q)


# ── M43: admin pass — اعطا/ابطال نقش [finn] ──


class PermissionGrantIn(BaseModel):
    user_id: int = Field(..., ge=1)
    permission: str = Field(..., min_length=3, max_length=40)
    expires_in_hours: int | None = Field(None, ge=1, le=24 * 365)
    note: str = Field("", max_length=200)


class RoleIn(BaseModel):
    role: str = Field(..., min_length=2, max_length=20)


@router.get("/permissions", summary="مجوزهای شخصی یک کاربر (QF-03) — فقط مالک")
def permissions_list(user_id: int, db: DbSession, user: CurrentUser):
    from modules.admin.permissions import list_grants

    return list_grants(db, actor=user, user_id=user_id)


@router.get("/permissions/known", summary="کلیدهای مجوز شناخته‌شده (QF-04)")
def permissions_known(user: CurrentUser):
    from modules.admin.permissions import list_known_permissions

    if user.role != "super_admin":
        raise ForbiddenError("فقط مالک سیستم (super_admin)")
    return list_known_permissions()


@router.post("/permissions", summary="اعطای مجوز شخصی با مدت (QF-03) — فقط مالک")
def permissions_grant(payload: PermissionGrantIn, db: DbSession, user: CurrentUser):
    from modules.admin.permissions import grant

    return grant(
        db,
        actor=user,
        user_id=payload.user_id,
        permission=payload.permission,
        expires_in_hours=payload.expires_in_hours,
        note=payload.note,
    )


@router.delete("/permissions/{grant_id}", summary="سلب مجوز شخصی (QF-03) — فقط مالک")
def permissions_revoke(grant_id: int, db: DbSession, user: CurrentUser):
    from modules.admin.permissions import revoke

    return revoke(db, actor=user, grant_id=grant_id)


@router.get("/users", summary="فهرست کاربران و نقش‌ها (M43-c1)")
def users_list(db: DbSession, user: CurrentUser):
    if user.role != "super_admin":
        raise ForbiddenError("فقط مالک سیستم (super_admin)")
    from modules.admin.roles import list_users

    return list_users(db)


@router.post("/users/{user_id}/role", summary="اعطا/تغییر نقش = admin pass (M43-c1)")
def grant_role(user_id: int, payload: RoleIn, db: DbSession, user: CurrentUser):
    from modules.admin.roles import set_role

    return set_role(db, actor=user, user_id=user_id, role=payload.role)


@router.delete("/users/{user_id}/role", summary="ابطال admin pass ← بازگشت به member (M43-c1)")
def revoke_role(user_id: int, db: DbSession, user: CurrentUser):
    from modules.admin.roles import revoke_role as _revoke

    return _revoke(db, actor=user, user_id=user_id)


@router.post("/users/{user_id}/lock", summary="قفل حساب کارکنان (WC-805 / F10-14)")
def lock_user(user_id: int, db: DbSession, user: CurrentUser):
    from modules.admin.roles import set_user_active

    return set_user_active(db, actor=user, user_id=user_id, active=False)


@router.post("/users/{user_id}/unlock", summary="بازکردن حساب کارکنان (WC-805 / F10-14)")
def unlock_user(user_id: int, db: DbSession, user: CurrentUser):
    from modules.admin.roles import set_user_active

    return set_user_active(db, actor=user, user_id=user_id, active=True)
