#!/usr/bin/env bash
# بالا آوردن کل اپ روی یک ماشین تازه — همان کاری که در سندباکس انجام شد.
#
# این اسکریپت «حافظهٔ سندباکس» را با «دستور» جایگزین می‌کند: هر چیزی که فقط در
# محیط موقت ساخته شده (venv، دیتابیس، دادهٔ نمایشی) این‌جا بازتولید می‌شود.
#
# استفاده:
#   bash scripts/dev/sandbox/run_ui.sh          # نصب + migrate + seed + بالا آوردن
#   SKIP_SEED=1 bash scripts/dev/sandbox/run_ui.sh
#
# پورت‌ها: بک‌اند 8000 · استودیو 5173
# ورود:    شماره‌های نمونه در scripts/dev/sandbox/README.md (OTP با dev_code در پاسخ)
set -uo pipefail

REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
BACKEND="$REPO/mp-app/backend"
STUDIO="$REPO/mp-app/studio"
PY="$REPO/.venv/bin/python"

export MP_ENVIRONMENT=development
export MP_ALLOW_IMPLICIT_DEV=true
export MP_SMS_PROVIDER=dev
export MP_ALLOW_DEV_OTP_ECHO=true
export MP_PAYMENT_GATEWAY=manual
export MP_SECRET_KEY="${MP_SECRET_KEY:-dev-only-not-a-secret-0123456789abcdef}"

echo "== ۱/۵ venv"
if [ ! -x "$PY" ]; then
  python3 -m venv "$REPO/.venv" || exit 2
  "$REPO/.venv/bin/pip" install -q -c "$BACKEND/requirements.txt" -e "$BACKEND[dev]" || exit 2
  "$REPO/.venv/bin/pip" install -q brotli websocket-client || exit 2
fi

echo "== ۲/۵ migrate"
cd "$BACKEND" || exit 2
"$PY" -m alembic upgrade head | tail -2 || exit 3

echo "== ۳/۵ seed"
if [ "${SKIP_SEED:-0}" != "1" ]; then
  "$PY" "$REPO/scripts/dev/sandbox/seed_demo.py" | tail -4
  "$PY" "$REPO/scripts/dev/sandbox/seed_ops.py" | tail -2
fi

echo "== ۴/۵ استودیو (npm ci اگر لازم بود)"
if [ ! -d "$STUDIO/node_modules" ]; then
  ( cd "$STUDIO" && npm ci --no-audit --no-fund >/tmp/mp-npm-ci.log 2>&1 ) || exit 4
fi

echo "== ۵/۵ بالا آوردن"
( cd "$BACKEND" && "$PY" -m uvicorn app.main:app --host 0.0.0.0 --port 8000 ) &
BACKEND_PID=$!
( cd "$STUDIO" && npm run dev ) &
STUDIO_PID=$!

trap 'kill $BACKEND_PID $STUDIO_PID 2>/dev/null' INT TERM
cat <<EOF

بک‌اند:  http://127.0.0.1:8000/health
استودیو: http://127.0.0.1:5173/login
(برای اسکرین‌شات: scripts/dev/sandbox/install_chromium.sh و بعد shoot_screens.py)

Ctrl-C برای توقف.
EOF
wait
