import { useEffect, useRef } from "react";

/**
 * اجرای یک اثر فقط در نخستین بارگذاری صفحه.
 *
 * چرا: الگوی `useEffect(() => { load(); }, [])` در چند صفحه با
 * `eslint-disable-next-line react-hooks/exhaustive-deps` تکرار شده بود.
 * این قلاب همان قصد را صریح می‌کند و بدون خاموش‌کردن قاعدهٔ lint کار می‌کند.
 */
export function useMountEffect(effect: () => void): void {
  const latest = useRef(effect);
  latest.current = effect;
  useEffect(() => {
    latest.current();
  }, []);
}
