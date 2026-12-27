#!/usr/bin/env bash
# نصب مرورگری که در سندباکس نیست — بدون Playwright و بدون CDN بسته.
#
# چرا این فایل وجود دارد:
#   این محیط هیچ مرورگری ندارد (نه chromium، نه chrome، نه firefox) و
#   `cdn.playwright.dev` / `storage.googleapis.com` بسته‌اند. تنها مسیر باز،
#   `registry.npmjs.org` است؛ پس Chromium از بستهٔ npm گرفته می‌شود.
#
# خروجی:  /tmp/mp-chromium/chrome  (اجراشدنی) + کتابخانه‌های NSS/GL و فونت‌ها
# مصرف:   scripts/dev/sandbox/shoot_screens.py
#
# استفاده:
#   bash scripts/dev/sandbox/install_chromium.sh
set -uo pipefail

DEST="${MP_CHROMIUM_DIR:-/tmp/mp-chromium}"
PKG="@sparticuz/chromium@131.0.1"
PY="${PYTHON:-python3}"
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"

mkdir -p "$DEST"
cd "$DEST" || exit 2

if [ -x "$DEST/chrome" ]; then
  echo "already installed: $DEST/chrome"
  "$DEST/chrome" --version 2>/dev/null || true
  exit 0
fi

echo "→ npm pack $PKG"
npm pack "$PKG" >/dev/null 2>&1 || { echo "npm pack failed (registry بسته است؟)"; exit 3; }
tar xzf sparticuz-chromium-*.tgz

echo "→ استخراج brotli (chromium + nss + swiftshader + fonts)"
"$PY" - <<'PY'
import brotli, pathlib
base = pathlib.Path("package/bin")
for name, out in (("chromium", "chrome"), ("al2023.tar", "al2023.tar"), ("swiftshader.tar", "swiftshader.tar"), ("fonts.tar", "fonts.tar")):
    src = base / f"{name}.br"
    pathlib.Path(out).write_bytes(brotli.decompress(src.read_bytes()))
    print(f"  {name}.br → {out}")
PY

mkdir -p libs fonts
tar xf al2023.tar -C libs 2>/dev/null
tar xf swiftshader.tar -C . 2>/dev/null
tar xf fonts.tar -C fonts 2>/dev/null
# fonts.conf داخل بسته به /var/task اشاره دارد و در این محیط فونت سیستمی نیست؛
# بدون config درست، Chromium با SkFontMgr FATAL کرش می‌کند و متن فارسی خالی می‌ماند.
mkdir -p "$DEST/fonts/fonts/Vazirmatn"
cp "$REPO"/mp-app/client/assets/fonts/Vazirmatn-*.ttf "$DEST/fonts/fonts/Vazirmatn/" 2>/dev/null || true
cat > "$DEST/fonts-usable.conf" <<CONF
<?xml version="1.0" ?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>$DEST/fonts/fonts</dir>
  <cachedir>/tmp/mp-fonts-cache</cachedir>
</fontconfig>
CONF
mkdir -p /tmp/mp-fonts-cache
chmod +x chrome

echo "→ بررسی اجرا"
export LD_LIBRARY_PATH="$DEST/libs/lib:$DEST/libs/usr/lib64:$DEST"
"$DEST/chrome" --version || { echo "chromium بالا نیامد"; exit 4; }

cat <<EOF

نصب شد: $DEST/chrome

اجرا (در یک ترمینال جدا، تا اسکرین‌شات‌ها کار کنند):
  FONTCONFIG_FILE=$DEST/fonts-usable.conf \\
  LD_LIBRARY_PATH=$DEST/libs/lib:$DEST/libs/usr/lib64:$DEST \\
  $DEST/chrome --headless=new --no-sandbox --no-zygote \\
    --disable-gpu --disable-dev-shm-usage --remote-debugging-port=9222 --remote-allow-origins=* \\
    --user-data-dir=$DEST/udd about:blank &

سپس:
  PYTHONPATH=$DEST python ...   # لازم نیست؛ cdp.py خودش به 127.0.0.1:9222 وصل می‌شود
  python scripts/dev/sandbox/shoot_screens.py
EOF
