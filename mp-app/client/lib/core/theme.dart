/// تم فلاتر — سیم‌کشی Material روی توکن‌های **تولیدشده**.
///
/// رنگ‌ها و فاصله‌ها دیگر این‌جا دستی نیستند: `design_tokens.g.dart` از
/// `mp-app/shared/design-tokens.json` ساخته می‌شود (تصمیم D-3). این فایل فقط کد
/// است (ThemeData، fontFamily، ColorScheme) — نه توکن.
///
/// چرا re-export: ۲۷۴ نقطه در کلاینت `MpColors.x` می‌نویسند و `core/theme.dart`
/// را import می‌کنند؛ export یعنی همان importها بدون تغییر کار می‌کنند و فقط یک
/// تعریف از هر رنگ در مخزن می‌ماند.
library;

import 'package:flutter/material.dart';

import 'design_tokens.g.dart';

export 'design_tokens.g.dart';

ThemeData mpTheme() {
  final base = ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    colorScheme: const ColorScheme.dark(
      primary: MpColors.primary,
      secondary: MpColors.accent,
      surface: MpColors.surface,
      error: MpColors.danger,
    ),
    scaffoldBackgroundColor: MpColors.background,
    fontFamily: MpType.fontFamily,
  );
  return base.copyWith(
    // کارت‌ها با GlassCard سبک می‌شوند (design tokens مشترک)
    textTheme: base.textTheme.apply(
      bodyColor: MpColors.textPrimary,
      displayColor: MpColors.textPrimary,
    ),
  );
}
