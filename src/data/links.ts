/** Only configured HTTPS destinations (or an explicitly allowed site asset). */
export function publicHref(
  value: string | null | undefined,
  allowLocal = false,
): string | null {
  if (!value || value !== value.trim() || /[\s\\]/.test(value)) return null;
  if (allowLocal && /^\/(?![\/])[^?#]+/.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}
