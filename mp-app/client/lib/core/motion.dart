/// حرکت کم‌شده و رده‌های زمانی (Q5 / M98 / T-36).
///
/// سیگنال پلتفرم: Android «Reduce motion / animations off» و iOS «Reduce Motion»
/// هر دو به `MediaQueryData.disableAnimations` می‌رسند. تا پیش از این loop،
/// انیمیشن‌ها duration ثابت داشتند (`AnimatedSwitcher(duration: 250ms)`,
/// `.animate().fadeIn(duration: 400.ms)`) و کاربری که حرکت را در سیستم‌عامل
/// خاموش کرده، همان ترنزیشن‌ها را مجبوراً می‌دید.
///
/// این فایل سه چیز می‌دهد:
/// ۱) `MpMotion.reduced(context)` — خواندن سیگنال، با fallback امن؛
/// ۲) `MpMotion.dur(context, base)` — duration صفر وقتی حرکت کم شده؛
/// ۳) `MpMotion.tier(context, tier)` — رده‌های معنایی T1/T2/T3 از توکن مشترک
///    (`MpMotionTiers` تولیدشده در `design_tokens.g.dart`)، هم‌نام با وب
///    (`MOTION_TIERS`). در reduced-motion صفر برمی‌گردد؛ «هم‌سانی معنا، نه جلوه».
///
/// برای `flutter_animate` از `target` استفاده می‌شود (`target: 0` یعنی همان
/// حالت نهایی بدون پخش انیمیشن) — بدون حذف خودِ انیمیشن، تا کد دو شاخه نشود.
///
/// محدودیت صادقانه: `HapticFeedback` «کاهش حرکت» نیست؛ لرزش عمداً از همین
/// فلگ پیروی نمی‌کند و کاربر/پلتفرم مسیر خودش را دارد (`MpHaptics.enabled`).
library;

import 'package:flutter/material.dart';

import 'design_tokens.g.dart';

/// رده‌های معنایی حرکت — همان نام‌های وب (T-33): micro/base/emphasis.
enum MpMotionTier { t1, t2, t3 }

abstract final class MpMotion {
  /// آیا کاربر کاهش حرکت را فعال کرده است؟
  static bool reduced(BuildContext context) =>
      MediaQuery.maybeOf(context)?.disableAnimations ?? false;

  /// duration مناسب؛ صفر وقتی حرکت کم شده است.
  static Duration dur(BuildContext context, Duration base) =>
      reduced(context) ? Duration.zero : base;

  /// مدت ردهٔ حرکت از توکن مشترک؛ در reduced-motion صفر.
  static Duration tier(BuildContext context, MpMotionTier tier) {
    if (reduced(context)) return Duration.zero;
    return switch (tier) {
      MpMotionTier.t1 => MpMotionTiers.t1,
      MpMotionTier.t2 => MpMotionTiers.t2,
      MpMotionTier.t3 => MpMotionTiers.t3,
    };
  }

  /// ضریب `target` در flutter_animate: ۰ یعنی بی‌انیمیشن، ۱ یعنی کامل.
  static double target(BuildContext context) => reduced(context) ? 0 : 1;
}
