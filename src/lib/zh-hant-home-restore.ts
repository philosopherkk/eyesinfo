import { usePrefs } from "@/lib/prefs";
import { PREFS_STORAGE_KEY, rememberZhHantInPrefsJson } from "@/lib/home-lang-redirect";

/** Write Traditional Chinese into saved prefs and the live store. */
export function rememberZhHantHomeLocale(): void {
  if (typeof window === "undefined") return;
  try {
    const next = rememberZhHantInPrefsJson(localStorage.getItem(PREFS_STORAGE_KEY));
    localStorage.setItem(PREFS_STORAGE_KEY, next);
  } catch {
    /* private mode / blocked storage */
  }
  usePrefs.getState().setLocale("zh-Hant");
}
