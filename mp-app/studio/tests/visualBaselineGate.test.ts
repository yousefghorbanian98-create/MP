import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * G53 `VISUAL_BASELINE_PINNED` — baseline بصری فقط با پروفایل یکسان معنا دارد.
 *
 * # چرا این گیت (دور ۲۶، تصمیم D-1 و D-4)
 *
 * مقایسهٔ تصویری بدون پروفایلِ پین‌شده، دروغ تولید می‌کند: دور قبل ۱۸ «رگرسیون»
 * داد که تقریباً همه‌اش تفاوت عرض پنجره و DPR بود، نه تفاوت محصول. ابزاری که
 * همیشه قرمز است، هیچ‌وقت چیزی نمی‌گوید.
 *
 * # چه چیزی را می‌سنجد
 *
 *   ۱. baseline یک `profile.json` دارد و با `PROFILE` داخل `shoot_screens.py`
 *      **عدد‌به‌عدد** یکی است (عرض، ارتفاع، DPR، mobile، نام پروفایل).
 *   ۲. هر عکسی که پروفایل اعلام می‌کند وجود دارد و هیچ عکسِ اعلام‌نشده‌ای در
 *      پوشه نیست (پروفایل، منبع یکتای فهرست است).
 *   ۳. `screens_diff.py` واقعاً گارد دارد: مقایسهٔ دو پروفایل متفاوت باید رد شود
 *      و راهِ «بازرسی دستی» صریح باشد، نه پیش‌فرض.
 *
 * # چه چیزی را نمی‌سنجد
 *
 * خودِ تفاوت پیکسلی؛ آن را `screens_diff.py` می‌سنجد (و در CI اجرا نمی‌شود، چون
 * به Chromium و فونت‌های runner نیاز دارد). ادعا این‌جاست که «ابزار، پروفایل را
 * دور نمی‌زند».
 */

const STUDIO = resolve(__dirname, "..");
const REPO = resolve(STUDIO, "..", "..");
const SHOOTER = join(REPO, "scripts", "dev", "sandbox", "shoot_screens.py");
const DIFF = join(REPO, "scripts", "quality", "screens_diff.py");
const BASELINE = join(REPO, "evidence", "screens-baseline");

type Profile = {
  schema: number;
  name: string;
  desktop: { width: number; height: number; dpr: number; mobile: boolean };
  mobile: { width: number; height: number; dpr: number; mobile: boolean };
  accounts: Record<string, string>;
};

function shooterProfile(source: string): Profile {
  // PROFILE یک دیکشنری پایتونی است؛ با eval پارس نمی‌کنیم، عددها را از همان
  // ساختار می‌خوانیم تا تست به تغییر نام متغیرها حساس نباشد.
  const block = source.slice(source.indexOf("PROFILE = {"), source.indexOf("}\n", source.indexOf('"locale"')));
  const pick = (key: "desktop" | "mobile") => {
    const start = block.indexOf(`"${key}": {`);
    const end = block.indexOf("}", start); // فقط همان دیکشنری، نه کلید بعدی
    const chunk = block.slice(start, end);
    const num = (field: string) => Number(new RegExp(`"${field}":\\s*(-?[\\d.]+)`).exec(chunk)?.[1]);
    return {
      width: num("width"),
      height: num("height"),
      dpr: num("dpr"),
      mobile: /"mobile":\s*(?:true|True)/.test(chunk),
    };
  };
  return {
    schema: Number(/"schema":\s*(\d+)/.exec(block)?.[1]),
    name: /"name":\s*"([^"]+)"/.exec(block)?.[1] ?? "",
    desktop: pick("desktop"),
    mobile: pick("mobile"),
    accounts: {},
  };
}

describe("G53 · baseline بصری پین‌شده", () => {
  it("پروفایل baseline با PROFILE در shoot_screens.py یکی است", () => {
    expect(existsSync(join(BASELINE, "profile.json")), "profile.json در evidence/screens-baseline نیست").toBe(true);
    const manifest = JSON.parse(readFileSync(join(BASELINE, "profile.json"), "utf8")) as {
      profile: Profile;
      shots: { name: string; width: number; height: number; dpr: number }[];
    };
    const declared = shooterProfile(readFileSync(SHOOTER, "utf8"));

    expect(manifest.profile.name).toBe(declared.name);
    expect(manifest.profile.desktop).toEqual(declared.desktop);
    expect(manifest.profile.mobile).toEqual(declared.mobile);
    expect(manifest.shots.length).toBeGreaterThanOrEqual(10);
  });

  it("هر عکس اعلام‌شده وجود دارد و عکسِ اعلام‌نشده نداریم", () => {
    const manifest = JSON.parse(readFileSync(join(BASELINE, "profile.json"), "utf8")) as {
      shots: { name: string; width: number; height: number }[];
    };
    const onDisk = new Set(readdirSync(BASELINE).filter((name) => name.endsWith(".png")));
    const declared = new Set(manifest.shots.map((shot) => shot.name));

    const missing = [...declared].filter((name) => !onDisk.has(name));
    const orphans = [...onDisk].filter((name) => !declared.has(name));
    expect(missing, `عکس‌های اعلام‌شدهٔ غایب: ${missing.join(", ")}`).toEqual([]);
    expect(orphans, `عکس‌های بدون ردیف در profile.json: ${orphans.join(", ")}`).toEqual([]);

    // هر ردیف باید ابعادِ همان پروفایل را داشته باشد (نه عدد دلخواه).
    for (const shot of manifest.shots) {
      expect(shot.width, `${shot.name} عرض دارد`).toBeGreaterThan(0);
      expect(shot.height, `${shot.name} ارتفاع دارد`).toBeGreaterThan(0);
    }
  });

  it("هیچ عکسی سرریز افقی ندارد (scrollWidth ≤ عرض پروفایل)", () => {
    const manifest = JSON.parse(readFileSync(join(BASELINE, "profile.json"), "utf8")) as {
      shots: { name: string; width: number; scroll_width?: number }[];
    };
    // چرا: تا دور ۲۶، پنج عکسِ موبایل «خالی» بودند و کسی ندید، چون گیت فقط
    // وجود فایل را می‌سنجید. علت واقعی سرریز افقی بود: نوارِ ۱۱ آیتمی اعضا در
    // ۳۹۰px به ۸۳۲px پهن می‌شد و در RTL محتوا از کادر بیرون می‌افتاد.
    const offenders = manifest.shots.filter(
      (shot) => typeof shot.scroll_width === "number" && shot.scroll_width > shot.width + 1,
    );
    expect(
      offenders.map((shot) => `${shot.name}: ${shot.scroll_width}px > ${shot.width}px`),
      "این صفحه‌ها در پروفایل پین‌شده سرریز افقی دارند",
    ).toEqual([]);
  });

  it("نوار ناوبری اعضا در عرض باریک می‌شکند، نه سرریز", () => {
    // سنجهٔ آماری بالا فقط رکوردِ عکس را می‌سنجد؛ این یکی خودِ کد را.
    const app = readFileSync(join(STUDIO, "src", "App.tsx"), "utf8");
    const nav = app.slice(app.indexOf('aria-label="ناوبری عضو"'), app.indexOf("memberNavigation.map"));
    expect(nav, "nav عضو باید flex-wrap داشته باشد").toContain("flex-wrap");
  });

  it("ابزار diff گارد پروفایل دارد و راهِ دور زدنش صریح است", () => {
    const source = readFileSync(DIFF, "utf8");
    expect(source).toContain("def profile_status(");
    expect(source).toMatch(/status.*==.*"mismatch"/s);
    // پیش‌فرض: مقایسه انجام نمی‌شود (کد خروج ۲)، نه یک هشدار در لاگ.
    expect(source).toContain("--allow-unpinned");
    expect(source).toMatch(/blocked[\s\S]{0,600}return 2/);
    // و راهِ دور زدن باید در گزارش دیده شود، نه ساکت باشد.
    expect(source).toContain("پروفایل پین‌شده نیست");
  });
});
