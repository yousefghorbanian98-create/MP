// UX-01 — axe روی صفحهٔ احراز‌شدهٔ `/member`، در همان Chrome که نشست seed شده.
//
// چرا این فایل: `UX-01` در همهٔ اجراهای ممیزی `not_run` بود («شمارش axe مرورگر
// لازم دارد»). ولی ممیزی همین حالا Chrome را با نشست واقعی بالا می‌آورد و
// Lighthouse از آن استفاده می‌کند؛ پس شمارش axe هم مانع فنی ندارد.
//
// این اسکریپت عمداً به puppeteer وابسته نیست: با CDP خام حرف می‌زند (همان روشی
// که `lighthouse_login.mjs` استفاده می‌کند)، پس هیچ بستهٔ تازه‌ای لازم نیست و
// همان Chrome موجود را به کار می‌برد.
//
// اجرا (بعد از lighthouse_login.mjs که Chrome را روی 9333 زنده می‌گذارد):
//   node tools/audit/axe_member.mjs --port 9333 --url http://127.0.0.1:4173/member \
//        --axe mp-app/studio/node_modules/axe-core/axe.min.js --out /tmp/axe.json
//
// کد خروج: 0 = هیچ نقض serious/critical نیست؛ 1 = نقض serious/critical هست؛
// 2 = ورودی/اتصال نامعتبر (نتیجه ساخته نمی‌شود، به‌جای «صفر نقض» جعلی).
import { readFileSync, writeFileSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), all[i + 1]]);
    return acc;
  }, []),
);
const PORT = Number(args.port ?? 9333);
const URL_TO_TEST = args.url ?? "http://127.0.0.1:4173/member";
const AXE = args.axe ?? "mp-app/studio/node_modules/axe-core/axe.min.js";
const OUT = args.out ?? "";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let axeSource;
try {
  axeSource = readFileSync(AXE, "utf8");
} catch (error) {
  console.error(`axe_member: cannot read axe-core at ${AXE}: ${error.message}`);
  process.exit(2);
}

let ws;
const pending = new Map();
let nextId = 0;
let sessionId = null;

function send(method, params = {}, useSession = true) {
  const id = ++nextId;
  const payload = { id, method, params };
  if (useSession && sessionId) payload.sessionId = sessionId;
  ws.send(JSON.stringify(payload));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`CDP timeout: ${method}`));
    }, 120000);
    pending.set(id, { resolve, reject, timer });
  });
}

async function main() {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
  if (!res.ok) throw new Error(`CDP version endpoint returned ${res.status}`);
  const { webSocketDebuggerUrl } = await res.json();
  ws = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", () => reject(new Error("WebSocket error")), { once: true });
  });
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject, timer } = pending.get(msg.id);
      clearTimeout(timer);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  });

  const { targetId } = await send("Target.createTarget", { url: "about:blank" }, false);
  const attached = await send(
    "Target.attachToTarget",
    { targetId, flatten: true },
    false,
  );
  sessionId = attached.sessionId;

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: URL_TO_TEST });
  // A small, honest wait: network-idle is not exposed by raw CDP here, and the
  // member page fetches data after first paint. Waiting a fixed 4 s matches the
  // Lighthouse run's load window better than racing the framework.
  await sleep(4000);

  const injected = await send("Runtime.evaluate", { expression: axeSource, returnByValue: true });
  if (injected.exceptionDetails) throw new Error("injecting axe-core failed");

  const run = await send("Runtime.evaluate", {
    expression: `axe.run(document, { runOnly: { type: "tag", values: ${JSON.stringify(TAGS)} } })`,
    awaitPromise: true,
    returnByValue: true,
  });
  if (run.exceptionDetails) throw new Error(String(run.exceptionDetails.text ?? "axe.run failed"));
  const results = run.result.value;
  // URL واقعی صفحه مهم است: اگر نشست برقرار نشده باشد، React به /login می‌رود و
  // «صفر نقض» یعنی صفحهٔ ورود سالم است، نه صفحهٔ عضو. فقط نام کلیدها ذخیره
  // می‌شود، نه مقدار توکن.
  const finalUrl = (
    await send("Runtime.evaluate", { expression: "location.href", returnByValue: true })
  ).result.value;
  const storageKeys = (
    await send("Runtime.evaluate", {
      expression:
        "({local: Object.keys(window.localStorage), session: Object.keys(window.sessionStorage)})",
      returnByValue: true,
    })
  ).result.value;

  const byImpact = {};
  for (const violation of results.violations) {
    const key = violation.impact ?? "unknown";
    byImpact[key] = (byImpact[key] ?? 0) + 1;
  }
  const blocking = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  const report = {
    url: URL_TO_TEST,
    finalUrl,
    storageKeys,
    axeVersion: results.testEngine?.version ?? "unknown",
    tags: TAGS,
    violations: results.violations.length,
    byImpact,
    blocking: blocking.length,
    nodes: results.violations.reduce((sum, v) => sum + v.nodes.length, 0),
    // Only identifiers and counts — never page text or member data.
    rules: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
    })),
  };
  if (OUT) writeFileSync(OUT, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
  console.error(
    `axe: ${report.violations} rule(s) violated, ${report.nodes} node(s), ` +
      `${report.blocking} serious/critical`,
  );
  return report.blocking > 0 ? 1 : 0;
}

let code = 2;
try {
  code = await main();
} catch (error) {
  console.error(`axe_member: ${error.message}`);
  code = 2;
} finally {
  try {
    ws?.close();
  } catch {
    /* ignore */
  }
}
process.exit(code);
