// k6 load test for the critical journeys (spec §Phase 6).
// Run: k6 run tools/audit/load-test.js --out json=evidence/audit-<DATE>/artifacts/k6-summary.json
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

const BASE = __ENV.MP_API_BASE || 'http://localhost:8000';
const PHONE = __ENV.MP_LOAD_PHONE || '09120000000';
const CODE = __ENV.MP_LOAD_OTP || '123456';

export default function () {
  const login = http.post(`${BASE}/api/v1/auth/otp/request`, JSON.stringify({ phone: PHONE }), {
    headers: { 'Content-Type': 'application/json' },
  });
  check(login, { 'otp request accepted': (r) => r.status < 500 });

  const verify = http.post(`${BASE}/api/v1/auth/otp/verify`, JSON.stringify({ phone: PHONE, code: CODE }), {
    headers: { 'Content-Type': 'application/json' },
  });
  check(verify, { 'otp verify answered': (r) => r.status < 500 });

  const classes = http.get(`${BASE}/api/v1/classes`);
  check(classes, { 'class list answered': (r) => r.status < 500 });
  sleep(1);
}
