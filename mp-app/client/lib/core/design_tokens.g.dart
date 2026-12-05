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
  static const background = Color(0xFF0B0F14);
  static const surface = Color(0xFF111827);
  static const surfaceGlass = Color(0x8C111827);
  static const border = Color(0x2E00B86A);
  static const borderStrong = Color(0x9900B86A);
  static const primary = Color(0xFF00B86A);
  static const primaryDark = Color(0xFF00995A);
  static const primaryLight = Color(0xFF34D399);
  static const accent = Color(0xFFFFD700);
  static const accentSoft = Color(0xFFFDE68A);
  static const textPrimary = Color(0xFFF3F6F8);
  static const textSecondary = Color(0xFF9CA3AF);
  static const danger = Color(0xFFF87171);
  static const warning = Color(0xFFFBBF24);
  static const info = Color(0xFF38BDF8);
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
  static const sm = 8.0;
  static const md = 12.0;
  static const lg = 16.0;
  static const full = 999.0;
}

/// مدت حرکت — از توکن‌های مشترک (همان عددهای وب).
abstract final class MpMotion {
  static const fast = Duration(milliseconds: 150);
  static const base = Duration(milliseconds: 250);
  static const slow = Duration(milliseconds: 450);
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
