"""مدل‌های auth — کاربر، OTP (فقط هش)، refresh token (قابل ابطال)."""

from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean, CheckConstraint, DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db.base import Base, TimestampMixin

if TYPE_CHECKING:
    from db.models.membership import Member


class User(TimestampMixin, Base):
    """کاربر سیستم (هر نقش). شمارهٔ موبایل شناسهٔ اصلی ورود است."""

    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    phone: Mapped[str] = mapped_column(String(15), unique=True, nullable=False, index=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    role: Mapped[str] = mapped_column(
        String(20), nullable=False, default="member"
    )  # member | coach | reception | manager
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    auth_version: Mapped[int] = mapped_column(
        Integer, default=0, server_default="0", nullable=False
    )

    member: Mapped[Member | None] = relationship(back_populates="user", uselist=False)  # noqa: F821


class OtpCode(Base):
    """کد OTP — فقط هش ذخیره می‌شود (G امنیتی — هرگز خام)."""

    __tablename__ = "otp_codes"

    id: Mapped[int] = mapped_column(primary_key=True)
    phone: Mapped[str] = mapped_column(String(15), nullable=False, index=True)
    code_hash: Mapped[str] = mapped_column(String(128), nullable=False)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    attempts: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    used: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )


class PhoneChangeChallenge(Base):
    """Challenge محدودعمرِ تغییر شماره با اثبات جداگانهٔ شمارهٔ قدیم و جدید."""

    __tablename__ = "phone_change_challenges"
    __table_args__ = (
        CheckConstraint(
            "old_attempts >= 0", name="ck_phone_change_challenges_old_attempts_nonnegative"
        ),
        CheckConstraint(
            "new_attempts >= 0", name="ck_phone_change_challenges_new_attempts_nonnegative"
        ),
    )

    challenge_id: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    old_phone: Mapped[str] = mapped_column(String(15), nullable=False)
    new_phone: Mapped[str] = mapped_column(String(15), nullable=False)
    old_code_hash: Mapped[str] = mapped_column(String(128), nullable=False)
    new_code_hash: Mapped[str | None] = mapped_column(String(128), nullable=True)
    old_attempts: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    new_attempts: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    expires_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, index=True
    )
    old_verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    invalidated_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )


class RefreshToken(Base):
    """توکن refresh ذخیره‌شده برای امکان ابطال («خروج از همهٔ دستگاه‌ها»)."""

    __tablename__ = "refresh_tokens"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    token_hash: Mapped[str] = mapped_column(String(128), nullable=False, unique=True)
    device_info: Mapped[str] = mapped_column(String(200), default="", nullable=False)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )


class AdminPermission(Base):
    """مجوز شخصی ادمین (QF-03).

    ردیف حذف نمی‌شود؛ ابطال با `revoked_at` و انقضا با `expires_at` ثبت می‌شود
    تا ممیزی کامل بماند. اثر مجوز **فقط سمت سرور** محاسبه می‌شود
    (`app.security.grants.is_granted`)، نه از روی توکن یا UI.
    """

    __tablename__ = "admin_permissions"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    permission: Mapped[str] = mapped_column(String(40), nullable=False, index=True)
    granted_by: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True
    )
    note: Mapped[str] = mapped_column(String(200), default="", nullable=False)
    expires_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    revoked_by: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), index=True, nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
