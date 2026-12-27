import http from 'k6/http';
import { check } from 'k6';

// Run from the repository root, for example:
// TOKEN_FILE=/path/to/synthetic-token TARGET=http://127.0.0.1:8768 \
//   ENDPOINT='/api/v1/library/exercises?limit=100&offset=100' k6 run mp-app/backend/tests/load/k6_library_slo.js
const endpoint = __ENV.ENDPOINT || '/health';
const isLibrary = endpoint.startsWith('/api/v1/library/');
const expectedRows = Number(__ENV.EXPECTED_ROWS || 100);
if (isLibrary && !__ENV.TOKEN_FILE) throw new Error('TOKEN_FILE is required for an authenticated library benchmark');
const token = isLibrary ? open(__ENV.TOKEN_FILE).trim() : '';

export const options = {
  vus: Number(__ENV.VUS || 8),
  duration: __ENV.DURATION || '8s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
    ...(isLibrary ? { http_req_duration: ['p(95)<300'] } : {}),
  },
};

export default function () {
  const headers = isLibrary ? { Authorization: `Bearer ${token}` } : {};
  const response = http.get(`${__ENV.TARGET || 'http://127.0.0.1:8768'}${endpoint}`, {
    headers,
    timeout: '10s',
  });
  check(response, {
    'status 200': (r) => r.status === 200,
    'expected body': (r) => {
      if (isLibrary) return Array.isArray(r.json()) && r.json().length === expectedRows;
      if (endpoint.endsWith('/ready')) return r.json().ready === true;
      return r.json().status === 'ok';
    },
  });
}
