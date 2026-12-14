/**
 * Homepage-only targets for `?lang=` on `/`.
 *
 * Other paths keep `?lang=` (deep links, tools, topics). Bare `/` with no
 * matching query is not redirected: a saved language preference is
 * localStorage and must not send `/` on to `/en` (that would loop with
 * the locale home, which persists the preference).
 *
 * Not expressed in vercel.json: those redirects forward the query string,
 * so `/?lang=zh-Hant` → `/` would become `/?lang=zh-Hant` again.
 */
const HOME_LANG_REDIRECT: Record<string, string> = {
  en: "/en",
  ja: "/ja",
  "zh-Hans": "/zh-Hans",
  "zh-CN": "/zh-Hans",
  "zh-Hant": "/",
};

function langParam(search: Record<string, unknown> | string): string | null {
  let raw: unknown;
  if (typeof search === "string") {
    const q = search.startsWith("?") ? search.slice(1) : search;
    raw = new URLSearchParams(q).get("lang");
  } else if (search && typeof search === "object") {
    raw = search.lang;
  }
  return typeof raw === "string" ? raw : null;
}

/** Destination path, or null when this request must stay put. */
export function homeLangRedirectTarget(
  pathname: string,
  search: Record<string, unknown> | string,
): string | null {
  const pathOnly = (pathname.split("#")[0] || "/").split("?")[0] || "/";
  const clean = pathOnly.replace(/\/$/, "") || "/";
  if (clean !== "/") return null;
  const lang = langParam(search);
  if (!lang) return null;
  return HOME_LANG_REDIRECT[lang] ?? null;
}
