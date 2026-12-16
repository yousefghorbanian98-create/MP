/// D-3 — توکن‌های فلاتر از JSON مشترک تولید می‌شوند، نه دستی.
///
/// چرا این تست لازم است: تولید کد به‌تنهایی هیچ‌چیز را قفل نمی‌کند. اگر کسی
/// `design_tokens.g.dart` را کنار بگذارد و رنگ‌ها را دستی در `theme.dart` بنویسد،
/// همه‌چیز سبز می‌ماند و کلاینت رنگ کهنه نشان می‌دهد — همان «ساخته شده ولی وصل
/// نشده» که در قاعدهٔ R-8 ممنوع است.
///
/// این تست مقدارِ **واقعیِ همین ماشین** را از JSON می‌خواند و با ثابتی که کد
/// فلاتر استفاده می‌کند مقایسه می‌کند. اگر یکی از دو طرف عوض شود و دیگری نه،
/// قرمز می‌شود.
library;

import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mp_client/core/theme.dart';

Map<String, dynamic> _tokens() {
  // `flutter test` از ریشهٔ پکیج اجرا می‌شود (mp-app/client).
  final file = File('../shared/design-tokens.json');
  expect(
    file.existsSync(),
    isTrue,
    reason: 'design-tokens.json پیدا نشد: ${file.absolute.path}',
  );
  return jsonDecode(file.readAsStringSync()) as Map<String, dynamic>;
}

/// رنگِ واقعیِ همان مقدار JSON — بدون اتکا به `Color.toString()`.
///
/// اولین نسخهٔ این تست رشتهٔ `Color.toString()` را مقایسه می‌کرد و در CI شکست
/// (`Color.toString()` بین نسخه‌های Flutter شکل عوض می‌کند). حالا خودِ `Color`
/// مقایسه می‌شود؛ هم دقیق‌تر است، هم به نسخهٔ SDK وابسته نیست.
Color _colorFromTokens(Map<String, dynamic> tokens, String key) {
  final value = (tokens['color'] as Map<String, dynamic>)[key] as String;
  expect(
    value.startsWith('#'),
    isTrue,
    reason: '$key باید hex باشد تا این تست بتواند مقایسه کند',
  );
  final hex = value.substring(1).toLowerCase();
  expect(hex.length, 6, reason: '$key باید #RRGGBB باشد');
  return Color(0xff000000 | int.parse(hex, radix: 16));
}

void main() {
  test('رنگ‌های تولیدشده با design-tokens.json یکی هستند', () {
    final tokens = _tokens();
    expect(MpColors.background, _colorFromTokens(tokens, 'background'));
    expect(MpColors.primary, _colorFromTokens(tokens, 'primary'));
    expect(MpColors.danger, _colorFromTokens(tokens, 'danger'));
    expect(MpColors.textPrimary, _colorFromTokens(tokens, 'textPrimary'));
  });

  test('فاصله‌ها و شعاع‌ها هم از همان فایل می‌آیند', () {
    final tokens = _tokens();
    final spacing = tokens['spacing'] as Map<String, dynamic>;
    final radius = tokens['radius'] as Map<String, dynamic>;
    expect(MpSpace.md, (spacing['md'] as num).toDouble());
    expect(MpSpace.lg, (spacing['lg'] as num).toDouble());
    expect(MpRadius.md, (radius['md'] as num).toDouble());
  });

  test('حرکت: مدت‌ها زیر ۳۰۰ میلی‌ثانیه‌اند (R-3) و از توکن‌ها می‌آیند', () {
    final tokens = _tokens();
    final motion = tokens['motion'] as Map<String, dynamic>;
    expect(MpDurations.fast.inMilliseconds, motion['fast']);
    expect(MpDurations.base.inMilliseconds, motion['base']);
    expect(MpDurations.fast.inMilliseconds, lessThan(300));
    expect(MpDurations.base.inMilliseconds, lessThan(300));
  });

  test('رده‌های حرکت T1/T2/T3 با توکن مشترک یکی‌اند (T-36)', () {
    final tokens = _tokens();
    final motion = tokens['motion'] as Map<String, dynamic>;
    final tiers = motion['tiers'] as Map<String, dynamic>;
    expect(MpMotionTiers.t1.inMilliseconds, tiers['T1']);
    expect(MpMotionTiers.t2.inMilliseconds, tiers['T2']);
    expect(MpMotionTiers.t3.inMilliseconds, tiers['T3']);
    expect(MpMotionTiers.t1, MpDurations.fast);
    expect(MpMotionTiers.t2, MpDurations.base);
    expect(MpMotionTiers.t1, lessThan(MpMotionTiers.t2));
    expect(MpMotionTiers.t2, lessThan(MpMotionTiers.t3));
  });

  test('تم واقعاً از همین ثابت‌ها ساخته می‌شود (نه از رنگ تازه)', () {
    final theme = mpTheme();
    expect(theme.colorScheme.primary, MpColors.primary);
    expect(theme.colorScheme.secondary, MpColors.accent);
    expect(theme.colorScheme.surface, MpColors.surface);
    expect(theme.scaffoldBackgroundColor, MpColors.background);

    final tokens = _tokens();
    final typography = tokens['typography'] as Map<String, dynamic>;
    final family = typography['fontFamily'] as String;
    final firstFamily = family.split(',').first.trim();
    expect(MpType.fontFamily, firstFamily);
  });
}
