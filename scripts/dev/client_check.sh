#!/usr/bin/env bash
# چک کلاینت فلاتر بدون نصب SDK روی ماشین میزبان.
#
# چرا: `flutter analyze` / `flutter test` / `dart format` هیچ‌جای این مخزن روی
# سیستم بدون Flutter SDK اجرا نمی‌شوند و همین باعث شد تغییرهای کلاینت چند بار
# «تأییدنشده» بمانند. `.devcontainer/Dockerfile` از قبل Flutter 3.50.x را نصب
# می‌کند؛ این اسکریپت همان image را یک‌بار می‌سازد و سه چک CI را داخلش اجرا
# می‌کند، پس نتیجه همان چیزی است که job `client-flutter` می‌بیند.
#
# اجرا:
#     bash scripts/dev/client_check.sh            # تحلیل + تست + قالب
#     bash scripts/dev/client_check.sh analyze    # فقط تحلیل
#
# نیاز: docker (یا podman با DOCKER=podman). بدون آن، اسکریپت با پیام روشن
# خارج می‌شود — موفقیت جعلی نمی‌سازد.
set -euo pipefail

cd "$(dirname "$0")/../.."
DOCKER="${DOCKER:-docker}"
STAGE="${1:-all}"

if ! command -v "$DOCKER" >/dev/null 2>&1; then
  echo "ERROR: $DOCKER نصب نیست. بدون Flutter SDK یا docker این چک اجرا نمی‌شود." >&2
  echo "       گزینه‌ها: docker نصب کن، یا Codespaces/devcontainer همین مخزن را باز کن." >&2
  exit 2
fi

if ! "$DOCKER" info >/dev/null 2>&1; then
  echo "ERROR: docker daemon در دسترس نیست." >&2
  exit 2
fi

IMAGE="mp-client-check:3.50.0"

"$DOCKER" build -f .devcontainer/Dockerfile -t "$IMAGE" . >/tmp/mp-client-check-build.log 2>&1 || {
  echo "ERROR: ساخت image شکست خورد؛ گزارش: /tmp/mp-client-check-build.log" >&2
  exit 1
}

run() {
  "$DOCKER" run --rm -v "$PWD:/work" -w /work/mp-app/client "$IMAGE" bash -lc "$1"
}

case "$STAGE" in
  analyze)
    run "flutter pub get && flutter analyze --no-fatal-infos"
    ;;
  all)
    run "flutter pub get"
    run "flutter analyze --no-fatal-infos"
    run "flutter test"
    # `dart format` به package config نیاز دارد، پس بعد از pub get اجرا می‌شود.
    run "dart format --output=none --set-exit-if-changed lib test tools"
    ;;
  *)
    echo "usage: bash scripts/dev/client_check.sh [analyze|all]" >&2
    exit 2
    ;;
esac
