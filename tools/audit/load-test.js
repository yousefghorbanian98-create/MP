// k6 load test for the critical journeys (spec §Phase 6).
// Run: MP_API_BASE=http://127.0.0.1:8000 k6 run tools/audit/load-test.js \
//      --summary-export evidence/audit-<DATE>/artifacts/k6-summary.json
//
// Login (OTP request + verify) happens once in setup(), not in every iteration:
// the OTP routes are rate limited per IP (3/second burst, 10/minute), so logging
// in per iteration would measure the limiter, not the API. The default function
// measures the guarded read paths a member session uses.
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE = __ENV.MP_API_BASE || 'http://127.0.0.1:8000';
const PHONE = __ENV.MP_LOAD_PHONE || '09120000000';
const CODE = __ENV.MP_LOAD_OTP || '';

export function setup() {
  const started = Date.now();
  const login = http.post(`${BASE}/api/v1/auth/otp/request`, JSON.stringify({ phone: PHONE }), {
    headers: { 'Content-Type': 'application/json' },
  });
  let code = CODE;
  if (!code && login.status < 400) {
    // Development only: the API echoes the code when MP_ALLOW_DEV_OTP_ECHO is on.
    try {
      code = login.json('dev_code') || '';
    } catch (_e) {
      code = '';
    }
  }
  const verify = http.post(
    `${BASE}/api/v1/auth/otp/verify`,
    JSON.stringify({ phone: PHONE, code }),
    { headers: { 'Content-Type': 'application/json' } },
  );
  const token = verify.status < 400 ? verify.json('access_token') || '' : '';
  console.log(`setup: otp_status=${login.status} verify_status=${verify.status} ` +
              `token=${token ? 'issued' : 'missing'} ms=${Date.now() - started}`);
  return { token };
}

export default function (data) {
  const headers = { Authorization: `Bearer ${data.token}` };

  const classes = http.get(`${BASE}/api/v1/classes`, { headers });
  check(classes, { 'class list answered 200': (r) => r.status === 200 });

  const health = http.get(`${BASE}/health`);
  check(health, { 'health answered 200': (r) => r.status === 200 });

  sleep(1);
}
