/** یک متن خطای امن از هر مقدار پرتاب‌شده؛ برای همهٔ صفحه‌ها یک‌جا. */
export function errorMessage(error: unknown, fallback = "خطای ناشناخته"): string {
  return error instanceof Error && error.message ? error.message : fallback;
}
