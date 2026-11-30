"""مدل‌های notification — اعلان درون‌برنامه‌ای/پیامکی."""

from __future__ import annotations

from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from db.base import Base


class Notification(Base):
    """اعلان عضو — از APScheduler یا رویدادهای سیستم ساخته می‌شود."""

    __tablename__ = "notifications"

    id: Mapped[int] = mapped_column(primary_key=True)
    member_id: Mapped[int] = mapped_column(
        ForeignKey("members.id", ondelete="CASCADE"), index=True, nullable=False
    )
    channel: Mapped[str] = mapped_column(String(10), default="inapp", nullable=False)
    title: Mapped[str] = mapped_column(String(120), nullable=False)
    body: Mapped[str] = mapped_column(Text, default="", nullable=False)
    kind: Mapped[str] = mapped_column(
        String(30), default="general", nullable=False, index=True
    )  # renewal | workout | reassessment | general
    read_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now(), index=True
    )


class PushSubscription(Base):
    """اشتراک پوش وب (OPS-13) — یک ردیف به‌ازای هر endpoint دستگاه.

    چرا `endpoint` یکتاست: مرورگر برای هر نصب/دستگاه یک URL اختصاصی می‌دهد و همان
    کلید طبیعی است؛ ثبت دوبارهٔ همان دستگاه باید به‌روزرسانی باشد، نه ردیف تازه
    (وگرنه پس از هر به‌روزرسانی اپ، انبوه ردیف مرده می‌سازیم).

    `member_id` همیشه از **نشست** می‌آید، نه از payload — همان قاعدهٔ G24
    (actor از بدنه ممنوع). ابطال، ردیف را حذف نمی‌کند بلکه `revoked_at` می‌زند تا
    «دستگاه چه زمانی جدا شد» قابل حسابرسی بماند.
    """

    __tablename__ = "push_subscriptions"

    id: Mapped[int] = mapped_column(primary_key=True)
    member_id: Mapped[int] = mapped_column(
        ForeignKey("members.id", ondelete="CASCADE"), index=True, nullable=False
    )
    endpoint: Mapped[str] = mapped_column(String(512), unique=True, nullable=False, index=True)
    p256dh: Mapped[str] = mapped_column(String(160), nullable=False)
    auth: Mapped[str] = mapped_column(String(80), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
    last_seen_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
