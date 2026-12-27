// GENERATED FILE — DO NOT EDIT.
// Source: mp-app/shared/design-tokens.json
// Regenerate: python3 scripts/gen_flutter_theme.py
// Check: python3 scripts/gen_flutter_theme.py --check
//
// چرا تولیدشده: رنگ‌ها پیش از این یک بار در JSON و یک بار دستی در theme.dart
// بودند؛ تغییر پالت یعنی دو ویرایش و یک جا همیشه عقب می‌ماند (D-3).
library;

import 'package:flutter/material.dart';

/// رنگ‌های برند — از توکن‌های مشترک.
abstract final class MpColors {
  static const background = Color(0xFF04090C);
  static const surface = Color(0xFF091015);
  static const surfaceBase = Color(0xFF04090C);
  static const surfaceRaised = Color(0xFF111A1F);
  static const surfaceOverlay = Color(0xFF1D252B);
  static const surfaceGlass = Color(0x8C091015);
  static const border = Color(0x4020282C);
  static const borderStrong = Color(0xB2BDC6CA);
  static const strokeSubtle = Color(0x4020282C);
  static const strokeStrong = Color(0xB2BDC6CA);
  static const primary = Color(0xFFBCF053);
  static const primaryDark = Color(0xFF8CB635);
  static const primaryLight = Color(0xFFCCFC76);
  static const accent = Color(0xFFCCFC76);
  static const accentSoft = Color(0xFFDEFFA7);
  static const ink = Color(0xFFEBEFF2);
  static const inkOnPrimary = Color(0xFF010200);
  static const textPrimary = Color(0xFFEBEFF2);
  static const textSecondary = Color(0xFF89949A);
  static const danger = Color(0xFFFF6C8B);
  static const warning = Color(0xFFF1C955);
  static const info = Color(0xFF64E0FF);
  static const success = Color(0xFFA1D862);
  static const successSoft = Color(0xFFCCFC76);
  static const successDeep = Color(0xFF8CB635);
  static const successPale = Color(0xFFDEFFA7);
}

/// فاصله‌گذاری — از توکن‌های مشترک.
abstract final class MpSpace {
  static const xs = 4.0;
  static const sm = 8.0;
  static const md = 16.0;
  static const lg = 24.0;
  static const xl = 32.0;
}

/// شعاع گوشه‌ها — از توکن‌های مشترک.
abstract final class MpRadius {
  static const sm = 4.0;
  static const md = 6.0;
  static const lg = 8.0;
  static const full = 999.0;
}

/// مدت حرکت — از توکن‌های مشترک (همان عددهای وب).
///
/// نام عمداً `MpDurations` است و نه `MpMotion`: کلاسِ `MpMotion` در
/// `lib/core/motion.dart` رفتارِ «کاهش حرکت» را نگه می‌دارد
/// (`reduced`/`dur`/`target`). اولین نسخهٔ این فایل همان نام را می‌ساخت و
/// نتیجه‌اش دو تعریفِ هم‌نام بود: تست‌های کلاینت با «ambiguous import»
/// می‌افتادند — دقیقاً چیزی که CI گرفت و محیط بدون SDK نمی‌گرفت.
abstract final class MpDurations {
  static const fast = Duration(milliseconds: 150);
  static const base = Duration(milliseconds: 250);
  static const slow = Duration(milliseconds: 450);
}

/// رده‌های معنایی حرکت — هم‌نام و هم‌مقدار با `MOTION_TIERS` وب (T-36).
/// `motion.dart` این مدت‌ها را می‌خواند و در reduced-motion صفر می‌کند.
abstract final class MpMotionTiers {
  static const t1 = Duration(milliseconds: 150);
  static const t2 = Duration(milliseconds: 250);
  static const t3 = Duration(milliseconds: 340);
}

/// تایپوگرافی — اندازه‌ها از توکن‌ها، خانوادهٔ فونت از همان رشته (اولین نام).
abstract final class MpType {
  static const fontFamily = 'Vazirmatn Variable';
  static const display = 32.0;
  static const title = 24.0;
  static const heading = 18.0;
  static const body = 14.0;
  static const caption = 12.0;
}
