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
 *
 * `/?lang=zh-Hant` still 308s to `/` with the query dropped. That hop also
 * sets a short-lived cookie so the landed homepage can remember Traditional
 * Chinese. The cookie is not a query, so it cannot loop the redirect.
 */
const HOME_LANG_REDIRECT: Record<string, string> = {
  en: "/en",
  ja: "/ja",
  "zh-Hans": "/zh-Hans",
  "zh-CN": "/zh-Hans",
  "zh-Hant": "/",
};

/** Must match the zustand persist `name` in `src/lib/prefs.ts`. */
export const PREFS_STORAGE_KEY = "eye-edu-prefs";

/** Short-lived signal that the homepage 308 was `?lang=zh-Hant`. Not HttpOnly. */
export const ZH_HANT_HOME_COOKIE = "eyesinfo-zh-hant";
export const ZH_HANT_HOME_COOKIE_VALUE = "1";
const ZH_HANT_HOME_COOKIE_MAX_AGE = 120;

export function zhHantHomeSetCookie(): string {
  return `${ZH_HANT_HOME_COOKIE}=${ZH_HANT_HOME_COOKIE_VALUE}; Path=/; Max-Age=${ZH_HANT_HOME_COOKIE_MAX_AGE}; SameSite=Lax`;
}

export function zhHantHomeClearCookie(): string {
  return `${ZH_HANT_HOME_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function zhHantHomeCookiePresent(cookieHeader: string): boolean {
  const needle = `${ZH_HANT_HOME_COOKIE}=${ZH_HANT_HOME_COOKIE_VALUE}`;
  return cookieHeader.split(";").some((part) => part.trim() === needle);
}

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

/**
 * Set-Cookie for the Traditional Chinese homepage hop only.
 * English, Japanese, and Simplified go to their own locale homes, which
 * already persist the language. Other paths are not redirected.
 */
export function zhHantHomeRedirectCookie(
  pathname: string,
  search: Record<string, unknown> | string,
): string | null {
  if (langParam(search) !== "zh-Hant") return null;
  if (homeLangRedirectTarget(pathname, search) !== "/") return null;
  return zhHantHomeSetCookie();
}

/** Rewrite persisted prefs JSON so the next read is Traditional Chinese. */
export function rememberZhHantInPrefsJson(raw: string | null): string {
  let data: unknown = null;
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = null;
    }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    data = { state: {}, version: 0 };
  }
  const record = data as Record<string, unknown>;
  if (!record.state || typeof record.state !== "object" || Array.isArray(record.state)) {
    record.state = {};
  }
  (record.state as Record<string, unknown>).locale = "zh-Hant";
  return JSON.stringify(record);
}

/**
 * Runs in the document head, before prefs rehydrate.
 * On `/` only: if the zh-Hant homepage cookie is set, write Traditional
 * Chinese into the saved prefs and clear the cookie. No navigation.
 */
export const ZH_HANT_HOME_BOOT_SCRIPT = `(function(){try{if(location.pathname!=="/")return;var name=${JSON.stringify(ZH_HANT_HOME_COOKIE)};var value=${JSON.stringify(ZH_HANT_HOME_COOKIE_VALUE)};var parts=document.cookie?document.cookie.split(";"):[];var present=false;for(var i=0;i<parts.length;i++){if(parts[i].trim()===name+"="+value)present=true;}if(!present)return;var key=${JSON.stringify(PREFS_STORAGE_KEY)};var raw=null;try{raw=localStorage.getItem(key);}catch(e){return;}var data=null;if(raw){try{data=JSON.parse(raw);}catch(e){data=null;}}if(!data||typeof data!=="object"||Array.isArray(data))data={state:{},version:0};if(!data.state||typeof data.state!=="object"||Array.isArray(data.state))data.state={};data.state.locale="zh-Hant";localStorage.setItem(key,JSON.stringify(data));document.cookie=${JSON.stringify(zhHantHomeClearCookie())};}catch(e){}})();`;

/** 308 response for a homepage lang query, or null when the request stays put. */
export function homeLangRedirectResponse(method: string, url: URL): Response | null {
  const m = (method || "GET").toUpperCase();
  if (m !== "GET" && m !== "HEAD") return null;
  const target = homeLangRedirectTarget(url.pathname, url.search);
  if (!target) return null;
  // 308 is cacheable. A stored hop would skip Set-Cookie on the next visit,
  // so a later `/?lang=zh-Hant` could not switch a remembered language back.
  const headers: Record<string, string> = {
    Location: target,
    "Cache-Control": "no-store",
  };
  const cookie = zhHantHomeRedirectCookie(url.pathname, url.search);
  if (cookie) headers["Set-Cookie"] = cookie;
  return new Response(null, { status: 308, headers });
}
