import { useEffect } from "react";
import { usePrefs } from "@/lib/prefs";
import { zhHantHomeClearCookie, zhHantHomeCookiePresent } from "@/lib/home-lang-redirect";
import { rememberZhHantHomeLocale } from "@/lib/zh-hant-home-restore";

/**
 * Backup for a full load if the head script did not clear the cookie,
 * and for a client navigation that left the cookie set.
 * Does nothing when the cookie is absent, so a later bare `/` keeps
 * whatever language was already saved.
 */
export function ZhHantHomeRestore() {
  useEffect(() => {
    if (!zhHantHomeCookiePresent(document.cookie)) return;
    rememberZhHantHomeLocale();
    const apply = () => {
      usePrefs.getState().setLocale("zh-Hant");
      document.cookie = zhHantHomeClearCookie();
    };
    const persist = usePrefs.persist;
    if (persist.hasHydrated()) apply();
    return persist.onFinishHydration(apply);
  }, []);
  return null;
}
