// Seed a logged-in Studio session for a Lighthouse run (spec §Phase 6, PER-04).
//
// The login route is public, so a fresh Lighthouse load never calls the API and
// cannot show what the app does once data is behind it. This helper:
//   1. runs the dev OTP flow against the real API (dev_code echo must be on),
//   2. writes the token pair to localStorage on the Studio origin,
//   3. leaves Chrome listening on a debugging port so `lighthouse --port=<port>`
//      reuses the same profile and loads the authenticated route.
//
// Studio reads tokens from sessionStorage and migrates a legacy localStorage
// pair on first read (src/lib/session.ts), which is why localStorage works here:
// localStorage survives a new tab, sessionStorage does not.
//
// Usage:
//   node tools/audit/lighthouse_login.mjs --api http://127.0.0.1:8010 \
//        --studio http://127.0.0.1:4174 --chrome <path> --port 9333 \
//        --profile /tmp/lh-profile --phone 09120000000
import { spawn } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), all[i + 1]]);
    return acc;
  }, []),
);
const API = args.api ?? "http://127.0.0.1:8010";
const STUDIO = args.studio ?? "http://127.0.0.1:4174";
const PORT = Number(args.port ?? 9333);
const PROFILE = args.profile ?? "/tmp/lh-profile";
const PHONE = args.phone ?? "09120000000";
const CHROME = args.chrome ?? process.env.CHROME_PATH ?? "";

if (!CHROME) {
  console.error("lighthouse_login: pass --chrome or set CHROME_PATH");
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cdp(url) {
  const socket = new WebSocket(url);
  let nextId = 0;
  const pending = new Map();
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  socket.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  };
  return {
    send(method, params = {}, sessionId) {
      const id = ++nextId;
      socket.send(JSON.stringify({ id, method, params, sessionId }));
      return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
    },
    close: () => socket.close(),
  };
}

async function waitForDevtools() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return (await res.json()).webSocketDebuggerUrl;
    } catch {
      // Chrome not up yet.
    }
    await sleep(500);
  }
  throw new Error("Chrome debug port did not open");
}

async function login() {
  const request = await fetch(`${API}/api/v1/auth/otp/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone: PHONE }),
  });
  const issued = await request.json();
  if (!request.ok) throw new Error(`otp/request ${request.status}`);
  const verify = await fetch(`${API}/api/v1/auth/otp/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone: PHONE, code: issued.dev_code ?? "" }),
  });
  const pair = await verify.json();
  if (!verify.ok) throw new Error(`otp/verify ${verify.status}`);
  return pair;
}

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    // بدون این، Chrome درخواست‌های 127.0.0.1 را از مسیر پراکسی سیستم رد
    // می‌کند و رندرر با «Connection closed» می‌میرد (۲۰۲۶-۱۲-۱۲). اینجا هیچ
    // پراکسی‌ای لازم نیست؛ صفحه و API هر دو محلی‌اند.
    "--no-proxy-server",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    "about:blank",
  ],
  // detached + unref: the browser must outlive this script. Without it the
  // open CDP socket keeps Node alive, the audit's 180 s wait times out, and the
  // run silently falls back to the anonymous page.
  { stdio: "ignore", detached: true },
);
chrome.unref();

try {
  const wsUrl = await waitForDevtools();
  const client = await cdp(wsUrl);
  const pair = await login();
  // عمداً یک فایل ثابت، نه خود اپ: studio توکن‌های localStorage را در اولین
  // خواندن به sessionStorage منتقل می‌کند و از localStorage حذف می‌کند
  // (src/lib/session.ts). sessionStorage هر تب جداست، پس اگر این تب اپ را
  // بالا بیاورد، تب بعدی Lighthouse بدون توکن می‌ماند و به /login می‌رود —
  // همان چیزی که اجرای ۲۰۲۶-۱۲-۱۱ ثبت کرد (`final_url=…/login?returnTo=%2F`).
  // یک asset ثابت همان origin است، پس localStorage کار می‌کند و اپ اجرا نمی‌شود.
  const { targetId } = await client.send("Target.createTarget", {
    url: `${STUDIO}/manifest.webmanifest`,
  });
  const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
  await sleep(1000);
  const seeded = await client.send(
    "Runtime.evaluate",
    {
      expression: `(() => {
        localStorage.setItem("mp_token", ${JSON.stringify(pair.access_token ?? "")});
        localStorage.setItem("mp_refresh", ${JSON.stringify(pair.refresh_token ?? "")});
        return { token: !!localStorage.getItem("mp_token"), url: location.href };
      })()`,
      returnByValue: true,
    },
    sessionId,
  );
  const check = await client.send(
    "Runtime.evaluate",
    {
      expression: `fetch("/api/v1/members/me", {headers: {Authorization: "Bearer " + localStorage.getItem("mp_token")}})
        .then(r => ({status: r.status})).catch(e => ({error: String(e)}))`,
      awaitPromise: true,
      returnByValue: true,
    },
    sessionId,
  );
  await client.send("Target.closeTarget", { targetId });
  client.close();
  console.log(JSON.stringify({ seeded: seeded.result.value, me: check.result.value, port: PORT }));
  if (!seeded.result.value?.token || check.result.value?.status !== 200) {
    throw new Error(`session not usable: ${JSON.stringify({ seeded: seeded.result.value, me: check.result.value })}`);
  }
} catch (err) {
  try {
    process.kill(-chrome.pid, "SIGKILL");
  } catch {
    chrome.kill("SIGKILL");
  }
  console.error(`lighthouse_login: ${err}`);
  process.exit(1);
}
console.log(`lighthouse_login: Chrome on ${PORT}; run: lighthouse --port=${PORT} ${STUDIO}/`);
// Chrome stays up for `lighthouse --port`. Exit explicitly; the CDP socket and
// the child handle would otherwise keep the event loop alive forever.
process.exit(0);
