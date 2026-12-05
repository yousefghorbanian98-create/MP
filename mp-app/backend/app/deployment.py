"""پروفایل استقرار — `small` امروز، `chain` روزی که باشگاه زنجیره‌ای شد.

# تصمیم مالک (۲۰۲۶-۱۱-۲۹)

«من یک باشگاه کوچک محلی دارم… این مسائل را همه را آپشنال قرار بده که اگر یک روزی
باشگاهم زنجیره‌ای شد، گوشهٔ برنامه باشه و بتونم فعالش کنم.»

دامنهٔ امروز = **همین یک باشگاه**. زنجیره‌ای شدن = آیندهٔ نامعلوم، نه قابلیت آماده.
این ماژول عمداً **کوچک** است: منطقِ «کدام پروفایل، چه چیزی لازم دارد» + یک نقطهٔ
اجرا که واقعاً صدا زده می‌شود. کدِ بیشتر برای پروفایلی که هیچ‌کس ندارد، همان اشتباه
«ساخت برای آیندهٔ نامعلوم» است.

# آنچه از قبل بود (و خوابیده بود)

* `BranchMixin.branch_id` در همهٔ جدول‌های اصلی، از مهاجرت اولیه.
* `FeatureFlag` + `PUT /admin/flags` با ممیزی.

کمبود فقط دو چیز بود: **پرچم `chain_mode`** و **جایی که برخوردِ پروفایل با
`branch_id` واقعاً سنجیده شود**. همین.

# قاعده‌ها

| پروفایل | `branch_id` مجاز | بندهای آپشنال |
|---|---|---|
| `small` (پیش‌فرض) | فقط ۱ | معوق، با شرط بازگشت |
| `chain` | هر شعبه | **اجباری** — تا انجام نشوند پروفایل «آماده» نیست |

`ready` در پروفایل `chain` عمداً محافظه‌کار است: تنها سیگنالی که کد می‌تواند واقعاً
ببیند، وجود `MP_BACKUP_PASSPHRASE` است (که `G47` را فعال می‌کند). `OPS-09` (drill
واقعی) و `OPS-10` (receiver بیرونی) سیگنال کدی ندارند، پس همیشه «باز» گزارش می‌شوند.
یعنی امروز اگر کسی `chain_mode` را روشن کند، پاسخ صادقانه می‌گیرد: **آماده نیست، و
دقیقاً این سه بند مانده است** — نه یک سبزیِ دروغ.
"""

from __future__ import annotations

from typing import Annotated

from fastapi import Depends, Header
from sqlalchemy.orm import Session

from app.deps import DbSession
from app.errors import ForbiddenError

PROFILE_SMALL = "small"
PROFILE_CHAIN = "chain"
CHAIN_FLAG = "chain_mode"
CHAIN_FLAG_DESCRIPTION = "پروفایل زنجیره‌ای: چند شعبه + بندهای آپشنال اجباری"

# شرط بازگشت — **یک** رشته، و `G48` تساوی‌اش با `RELEASE-READINESS.md` را می‌سنجد.
CHAIN_ACTIVATED_WHEN = "branch_count > 1 or users > 500"
ANDROID_ACTIVATED_WHEN = 'flavor == "android"'

# بندهایی که در پروفایل زنجیره‌ای اجباری می‌شوند (همان سه بند DEFERRED).
CHAIN_REQUIRED_ITEMS = ("OPS-08", "OPS-09", "OPS-10")
# بندهایی که فقط با «فلیور اندروید» معنی دارند.
ANDROID_ITEMS = ("QA-07",)
SMALL_PROFILE_MAX_BRANCH_ID = 1

# سیگنال‌های کدی: تنها چیزی که کد می‌تواند واقعاً ببیند.
_ITEM_SIGNALS = {
    # بکاپ رمزگذاری‌شده روی همان هاست (G47) — بدون جملهٔ رمز، بکاپی ساخته نمی‌شود.
    "OPS-08": lambda env: bool(env.get("MP_BACKUP_PASSPHRASE")),
}

BRANCH_HEADER = "X-Branch-Id"


def profile_of(chain_enabled: bool) -> str:
    return PROFILE_CHAIN if chain_enabled else PROFILE_SMALL


def chain_mode_enabled(db: Session) -> bool:
    """پرچم `chain_mode` از همان جدولی خوانده می‌شود که `PUT /admin/flags` می‌نویسد.

    پرچمی که خوانده نشود، تزئین است — `G48` روی همین جمله سنجیده می‌شود.
    """
    from sqlalchemy import select

    from db.models.admin import FeatureFlag

    enabled = db.scalar(select(FeatureFlag.enabled).where(FeatureFlag.key == CHAIN_FLAG))
    return bool(enabled)


def current_profile(db: Session) -> str:
    return profile_of(chain_mode_enabled(db))


def allowed_branch_ids(profile: str) -> tuple[int, ...] | None:
    """`None` = همهٔ شعبه‌ها مجاز. `small` فقط شعبهٔ ۱."""
    if profile == PROFILE_CHAIN:
        return None
    return (SMALL_PROFILE_MAX_BRANCH_ID,)


def assert_branch_allowed(profile: str, branch_id: int) -> None:
    allowed = allowed_branch_ids(profile)
    if allowed is not None and branch_id not in allowed:
        raise ForbiddenError(
            f"پروفایل «{profile}» فقط شعبهٔ {allowed[0]} را می‌پذیرد؛ "
            f"branch_id={branch_id}. برای چند شعبه، chain_mode را روشن کنید "
            f"(شرط بازگشت: {CHAIN_ACTIVATED_WHEN})."
        )


def required_items(profile: str, env: dict[str, str] | None = None) -> tuple[str, ...]:
    """بندهایی که در این پروفایل **باید** انجام شده باشند."""
    if profile != PROFILE_CHAIN:
        return ()
    return CHAIN_REQUIRED_ITEMS


def deferred_items(profile: str) -> tuple[dict[str, str], ...]:
    """بندهای معوق و شرط بازگشتشان — همان چیزی که در `RELEASE-READINESS.md` است."""
    if profile == PROFILE_CHAIN:
        return ()
    items = [{"id": item, "activated_when": CHAIN_ACTIVATED_WHEN} for item in CHAIN_REQUIRED_ITEMS]
    items += [{"id": item, "activated_when": ANDROID_ACTIVATED_WHEN} for item in ANDROID_ITEMS]
    return tuple(items)


def profile_status(db: Session, env: dict[str, str] | None = None) -> dict:
    """تصویر کامل برای `GET /admin/profile` — و مدرکِ این‌که پرچم اثر دارد."""
    import os

    env = dict(os.environ) if env is None else env
    profile = current_profile(db)
    required = required_items(profile, env)
    missing = [
        item for item in required if not (_ITEM_SIGNALS.get(item) and _ITEM_SIGNALS[item](env))
    ]
    return {
        "profile": profile,
        "chain_mode": profile == PROFILE_CHAIN,
        "chain_activated_when": CHAIN_ACTIVATED_WHEN,
        "allowed_branch_ids": list(allowed_branch_ids(profile) or []),
        "all_branches_allowed": allowed_branch_ids(profile) is None,
        "required": list(required),
        "missing": missing,
        "ready": not missing,
        "deferred": list(deferred_items(profile)),
    }


def branch_scope(
    db: DbSession,
    branch_id: Annotated[int, Header(alias=BRANCH_HEADER)] = SMALL_PROFILE_MAX_BRANCH_ID,
) -> int:
    """Dependency: هر درخواستِ admin یک شعبه را اعلام می‌کند (پیش‌فرض ۱).

    امروز همه‌چیز `branch_id=1` است؛ پس این dependency برای رفتار فعلی هیچ اثری ندارد.
    اثرش روزی ظاهر می‌شود که کسی (اشتباهاً یا زودتر از موعد) شعبهٔ ۲ را صدا بزند:
    در پروفایل `small` پاسخ ۴۰۳ با دلیل روشن است، نه داده‌ای که به شعبهٔ اشتباه می‌رود.
    """
    assert_branch_allowed(current_profile(db), branch_id)
    return branch_id


BranchScope = Annotated[int, Depends(branch_scope)]
