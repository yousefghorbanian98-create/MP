/**
 * پیش‌نمایش توکن‌های طراحی (T-26 / BM-01) — دادهٔ `mp-app/studio/preview.html`.
 *
 * چرا ماژول جدا و نه اسکریپت درون HTML: توکن‌ها از `mp-app/shared/design-tokens.json`
 * خوانده می‌شوند و همان مسیری است که اپ مصرف می‌کند؛ یک منبع، بدون کپی دستی.
 */
import tokens from "../../../shared/design-tokens.json";

const root = document.documentElement;
const c = tokens.color;
root.style.background = c.background;
root.style.color = c.textPrimary;
root.style.setProperty("--brand", c.primary);
root.style.setProperty("--info", c.info);
root.style.setProperty("--swatch-border", c.border);
root.style.setProperty("--stroke-subtle", c.strokeSubtle);
const version = document.getElementById("version");
if (version) version.textContent = tokens.version;

const el = (tag: string, className?: string, text?: string): HTMLElement => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const mount = (id: string): HTMLElement | null => document.getElementById(id);

// ۱. رنگ — سطوح در بخش ۲ نمایش داده می‌شوند
const surfacesKeys = new Set([
  "background",
  "surface",
  "surfaceBase",
  "surfaceRaised",
  "surfaceOverlay",
  "surfaceGlass",
]);
const colors = mount("colors");
for (const [name, value] of Object.entries(c)) {
  if (surfacesKeys.has(name) || !colors) continue;
  const box = el("div", "swatch");
  const chip = el("div", "chip");
  chip.style.background = value;
  const meta = el("div", "meta");
  meta.append(el("b", "", name), document.createElement("br"), el("code", "", value));
  box.append(chip, meta);
  colors.append(box);
}

// ۲. سطوح و ارتفاع
const surfaces = mount("surfaces");
const surfaceInfo: [string, string, string][] = [
  ["base", c.surfaceBase, tokens.elevation.raised],
  ["raised", c.surfaceRaised, tokens.elevation.raised],
  ["overlay", c.surfaceOverlay, tokens.elevation.overlay],
  ["glass", c.surfaceGlass, tokens.elevation.raised],
];
for (const [name, bg, shadow] of surfaceInfo) {
  if (!surfaces) break;
  const card = el("div", "card");
  card.style.background = bg;
  card.style.boxShadow = shadow;
  card.append(el("b", "", `surface-${name}`), el("div", "", bg));
  surfaces.append(card);
}

// ۳. تایپوگرافی
const type = mount("type");
const scale: [keyof typeof tokens.typography, string][] = [
  ["display", "عنوان صفحه — Program"],
  ["title", "عنوان بخش — برنامهٔ هفته"],
  ["heading", "زیرعنوان — جلسهٔ امروز"],
  ["body", "متن اصلی — برای شروع تمرین، تمرین را انتخاب کنید."],
  ["caption", "کپشن — آخرین به‌روزرسانی: امروز"],
];
for (const [key, sample] of scale) {
  if (!type || key === "fontFamily") continue;
  const line = el("div", "", sample);
  line.style.fontSize = `${tokens.typography[key]}px`;
  line.style.margin = "0 0 8px";
  line.style.fontWeight = key === "display" || key === "title" ? "700" : "400";
  type.append(line);
}
const signature = el("div", "signature", "Muscle Paradise");
signature.style.fontSize = "28px";
signature.style.fontWeight = "700";
type?.append(signature);

// ۴. فاصله و شعاع
const spacing = mount("spacing");
for (const [name, value] of Object.entries(tokens.spacing)) {
  if (!spacing) break;
  const wrap = el("div");
  const bar = el("div", "bar");
  bar.style.width = `${value * 3}px`;
  bar.style.height = "12px";
  wrap.append(bar, el("div", "", `${name} — ${value}px`));
  spacing.append(wrap);
}
const radius = mount("radius");
for (const [name, value] of Object.entries(tokens.radius)) {
  if (!radius) break;
  const box = el("div");
  box.style.width = "72px";
  box.style.height = "48px";
  box.style.border = `1px solid ${c.primary}`;
  box.style.borderRadius = `${Math.min(value, 24)}px`;
  box.append(el("div", "", `${name} ${value}`));
  radius.append(box);
}

// ۵. حرکت
const motion = mount("motion");
const tiers: [keyof typeof tokens.motion, string][] = [
  ["fast", "micro — hover، فشار دکمه"],
  ["base", "base — ورود کارت، تعویض تب"],
  ["slow", "emphasis — ورود صفحه، مودال"],
];
for (const [key, label] of tiers) {
  if (!motion) break;
  const tr = el("tr");
  tr.append(el("td", "", label), el("td", "", `${tokens.motion[key]}ms`));
  motion.append(tr);
}

// ۶. نقشهٔ معنایی — جایگزینی رنگ خام
const semantic = mount("semantic");
const mapping: [string, string][] = [
  ["emerald-200", "success-pale"],
  ["emerald-300", "success-soft"],
  ["emerald-400", "success"],
  ["emerald-500", "success-deep"],
  ["emerald-radial", "brand-radial"],
];
for (const [raw, token] of mapping) {
  if (!semantic) break;
  const tr = el("tr");
  tr.append(el("td", "", raw), el("td", "", token));
  semantic.append(tr);
}
