import { useState } from "react";

import { JP7_SITES, recordJp7 } from "../lib/api";
import { Input, Select } from "../lib/antdShim";
import { latinDecimal } from "../lib/digits";
import { errorMessage } from "../lib/errors";

/**
 * F10-12 — فرم ثبت اندازه‌گیری JP7 (۷ چین پوستی، خام میلی‌متر).
 *
 * فقط نقش‌های مجاز (مربی/سرپرست/مدیر/مالک) این پنل را می‌بینند؛ سرور هم
 * درخواست عضو را با ۴۰۳ رد می‌کند. درصد چربی محاسبه نمی‌شود: معادله تا
 * تأیید مرجع مستقل قفل است (D-012) و فقط دادهٔ خام ثبت می‌شود.
 */

const SITE_LABELS: Record<string, string> = {
  chest: "سینه",
  triceps: "پشت بازو",
  subscapular: "زیر کتف",
  suprailiac: "بالای خاصره",
  abdomen: "شکم",
  thigh: "ران",
  calf: "ساق",
};

export function Jp7EntryPanel({
  memberId,
  onRecorded,
}: {
  memberId: number;
  onRecorded?: () => void;
}) {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [folds, setFolds] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function submit() {
    const ageNum = Number(latinDecimal(age).trim());
    if (!Number.isInteger(ageNum) || ageNum < 10 || ageNum > 100) {
      setError("سن باید عددی صحیح بین ۱۰ تا ۱۰۰ باشد.");
      return;
    }
    const skinfolds: Record<string, number> = {};
    let sum = 0;
    for (const site of JP7_SITES) {
      const raw = folds[site];
      if (raw === undefined || raw.trim() === "") {
        setError("هر هفت چین پوستی باید وارد شود.");
        return;
      }
      const n = Number(latinDecimal(raw).trim());
      if (!Number.isFinite(n) || n < 0 || n > 100) {
        setError(`مقدار «${SITE_LABELS[site]}» باید عددی بین ۰ تا ۱۰۰ باشد.`);
        return;
      }
      skinfolds[site] = n;
      sum += n;
    }
    if (sum <= 0) {
      setError("مجموع چین‌ها باید مثبت باشد.");
      return;
    }

    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await recordJp7({ member_id: memberId, age: ageNum, gender, skinfolds_mm: skinfolds });
      setFolds({});
      setNotice("اندازه‌گیری JP7 ثبت شد.");
      onRecorded?.();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="surface-card space-y-3 p-4"
      aria-labelledby="jp7-entry-title"
      data-testid="jp7-entry-panel"
    >
      <div>
        <h2 id="jp7-entry-title" className="text-sm font-semibold">
          ثبت اندازه‌گیری چین‌های پوستی (JP7)
        </h2>
        <p className="mt-0.5 text-xs text-ink-dim">
          فقط نقش‌های مجاز (مربی، سرپرست، مدیر، مالک) — عضو فقط روند خودش را می‌بیند.
          درصد چربی محاسبه نمی‌شود؛ معادله تا تأیید مرجع مستقل قفل است.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}
      {notice && <p className="text-xs text-success-soft">{notice}</p>}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <label className="text-xs">
          <span className="mb-1 block text-ink-dim">سن</span>
          <Input
            aria-label="سن"
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(latinDecimal(e.target.value))}
          />
        </label>
        <label className="text-xs">
          <span className="mb-1 block text-ink-dim">جنسیت</span>
          <Select
            aria-label="جنسیت"
            value={gender}
            onChange={(value: string) => setGender(value === "female" ? "female" : "male")}
            options={[
              { value: "male", label: "آقا" },
              { value: "female", label: "بانو" },
            ]}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">
        {JP7_SITES.map((site) => (
          <label key={site} className="text-xs">
            <span className="mb-1 block text-ink-dim">{SITE_LABELS[site]} (mm)</span>
            <Input
              aria-label={SITE_LABELS[site]}
              inputMode="decimal"
              value={folds[site] ?? ""}
              onChange={(e) =>
                setFolds((prev) => ({ ...prev, [site]: latinDecimal(e.target.value) }))
              }
            />
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={() => void submit()}
        disabled={busy}
        className="btn-primary rounded-lg px-4 py-2 text-xs disabled:opacity-50"
      >
        {busy ? "در حال ثبت…" : "ثبت اندازه‌گیری JP7"}
      </button>
    </section>
  );
}
