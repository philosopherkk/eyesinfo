import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { SEO_DESCRIPTIONS } from "../data/seo-descriptions.ts";
import { toHans } from "../i18n/hans.ts";
import { UI } from "../i18n/ui.ts";
import {
  homeLangRedirectResponse,
  homeLangRedirectTarget,
  PREFS_STORAGE_KEY,
  rememberZhHantInPrefsJson,
  ZH_HANT_HOME_BOOT_SCRIPT,
  zhHantHomeClearCookie,
  zhHantHomeCookiePresent,
  zhHantHomeRedirectCookie,
  zhHantHomeSetCookie,
} from "./home-lang-redirect.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("homeLangRedirectTarget", () => {
  it("sends only the approved homepage lang queries to locale homes", () => {
    assert.equal(homeLangRedirectTarget("/", "?lang=en"), "/en");
    assert.equal(homeLangRedirectTarget("/", "?lang=ja"), "/ja");
    assert.equal(homeLangRedirectTarget("/", "?lang=zh-Hans"), "/zh-Hans");
    assert.equal(homeLangRedirectTarget("/", "?lang=zh-CN"), "/zh-Hans");
    assert.equal(homeLangRedirectTarget("/", "?lang=zh-Hant"), "/");
    assert.equal(homeLangRedirectTarget("/", { lang: "en" }), "/en");
  });

  it("does not redirect bare / or other pages that use ?lang=", () => {
    assert.equal(homeLangRedirectTarget("/", ""), null);
    assert.equal(homeLangRedirectTarget("/", "?utm=1"), null);
    assert.equal(homeLangRedirectTarget("/", "?lang=zh-cn"), null);
    assert.equal(homeLangRedirectTarget("/", "?lang=fr"), null);
    assert.equal(homeLangRedirectTarget("/en", "?lang=en"), null);
    assert.equal(homeLangRedirectTarget("/t/d10", "?lang=en"), null);
    assert.equal(homeLangRedirectTarget("/t/t-pterygium", "?lang=ja"), null);
    assert.equal(homeLangRedirectTarget("/resources", "?lang=zh-Hans"), null);
    assert.equal(homeLangRedirectTarget("/saved", "?lang=en"), null);
    assert.equal(homeLangRedirectTarget("/legal", "?lang=ja"), null);
  });

  it("drops extra query params by naming a path with no search", () => {
    assert.equal(homeLangRedirectTarget("/", "?lang=en&utm=1"), "/en");
    assert.equal(homeLangRedirectTarget("/", "?utm=1&lang=zh-Hant"), "/");
  });

  it("is wired as HTTP 308 in routing, not as a query-preserving vercel.json rule", () => {
    const index = readFileSync(join(ROOT, "src/routes/index.tsx"), "utf8");
    const middleware = readFileSync(
      join(ROOT, "server/middleware/home-lang-redirect.ts"),
      "utf8",
    );
    const vercel = readFileSync(join(ROOT, "vercel.json"), "utf8");
    const root = readFileSync(join(ROOT, "src/routes/__root.tsx"), "utf8");
    const prefs = readFileSync(join(ROOT, "src/lib/prefs.ts"), "utf8");
    assert.match(index, /homeLangRedirectTarget/);
    assert.match(index, /statusCode:\s*308/);
    assert.match(index, /zhHantHomeRedirectCookie/);
    assert.match(middleware, /homeLangRedirectResponse/);
    assert.match(root, /ZH_HANT_HOME_BOOT_SCRIPT/);
    assert.match(prefs, new RegExp(`name:\\s*"${PREFS_STORAGE_KEY}"`));
    assert.doesNotMatch(vercel, /"key":\s*"lang"/);
    assert.doesNotMatch(ZH_HANT_HOME_BOOT_SCRIPT, /location\s*=/);
    assert.doesNotMatch(ZH_HANT_HOME_BOOT_SCRIPT, /location\.href/);
  });
});

describe("zh-Hant homepage restore", () => {
  it("sets the restore cookie only on the Traditional Chinese homepage hop", () => {
    const cookie = zhHantHomeSetCookie();
    assert.equal(zhHantHomeRedirectCookie("/", "?lang=zh-Hant"), cookie);
    assert.equal(zhHantHomeRedirectCookie("/", "?utm=1&lang=zh-Hant"), cookie);
    assert.equal(zhHantHomeRedirectCookie("/", { lang: "zh-Hant" }), cookie);
    assert.match(cookie, /eyesinfo-zh-hant=1/);
    assert.match(cookie, /Max-Age=120/);
    assert.match(cookie, /SameSite=Lax/);
    assert.doesNotMatch(cookie, /HttpOnly/i);
    assert.doesNotMatch(cookie, /Secure/i);
    assert.doesNotMatch(cookie, /\?/);
    assert.equal(zhHantHomeRedirectCookie("/", "?lang=en"), null);
    assert.equal(zhHantHomeRedirectCookie("/", "?lang=ja"), null);
    assert.equal(zhHantHomeRedirectCookie("/", "?lang=zh-Hans"), null);
    assert.equal(zhHantHomeRedirectCookie("/", "?lang=zh-CN"), null);
    assert.equal(zhHantHomeRedirectCookie("/", ""), null);
    assert.equal(zhHantHomeRedirectCookie("/t/d1", "?lang=zh-Hant"), null);
    assert.equal(zhHantHomeCookiePresent("eyesinfo-zh-hant=1"), true);
    assert.equal(zhHantHomeCookiePresent("a=b; eyesinfo-zh-hant=1; c=d"), true);
    assert.equal(zhHantHomeCookiePresent("eyesinfo-zh-hant=0"), false);
    assert.equal(zhHantHomeCookiePresent(""), false);
    assert.match(zhHantHomeClearCookie(), /Max-Age=0/);
  });

  it("308s with Location and Set-Cookie, and does not loop on bare /", () => {
    const zh = homeLangRedirectResponse("GET", new URL("http://local/?lang=zh-Hant"));
    assert.ok(zh);
    assert.equal(zh.status, 308);
    assert.equal(zh.headers.get("location"), "/");
    assert.equal(zh.headers.get("cache-control"), "no-store");
    assert.equal(zh.headers.get("set-cookie"), zhHantHomeSetCookie());
    assert.equal(homeLangRedirectResponse("GET", new URL("http://local/")), null);
    assert.equal(
      homeLangRedirectResponse("GET", new URL("http://local/?lang=zh-Hant"))?.headers.get("location"),
      "/",
    );

    for (const [query, location] of [
      ["?lang=en", "/en"],
      ["?lang=ja", "/ja"],
      ["?lang=zh-Hans", "/zh-Hans"],
      ["?lang=zh-CN", "/zh-Hans"],
    ] as const) {
      const res = homeLangRedirectResponse("GET", new URL(`http://local/${query}`));
      assert.ok(res);
      assert.equal(res.status, 308);
      assert.equal(res.headers.get("location"), location);
      assert.equal(res.headers.get("cache-control"), "no-store");
      assert.equal(res.headers.get("set-cookie"), null);
    }

    assert.equal(
      homeLangRedirectResponse("GET", new URL("http://local/t/d1?lang=zh-Hant")),
      null,
    );
    assert.equal(homeLangRedirectResponse("POST", new URL("http://local/?lang=en")), null);
  });

  it("rewrites a remembered language to Traditional Chinese and keeps other prefs", () => {
    const stored = JSON.stringify({
      state: { fontPx: 19, locale: "en", saved: ["d1"] },
      version: 0,
    });
    const next = JSON.parse(rememberZhHantInPrefsJson(stored)) as {
      state: { fontPx: number; locale: string; saved: string[] };
      version: number;
    };
    assert.equal(next.state.locale, "zh-Hant");
    assert.equal(next.state.fontPx, 19);
    assert.deepEqual(next.state.saved, ["d1"]);
    assert.equal(next.version, 0);

    for (const locale of ["ja", "zh-Hans"]) {
      const raw = JSON.stringify({ state: { locale }, version: 0 });
      const parsed = JSON.parse(rememberZhHantInPrefsJson(raw)) as {
        state: { locale: string };
      };
      assert.equal(parsed.state.locale, "zh-Hant");
    }

    const fresh = JSON.parse(rememberZhHantInPrefsJson(null)) as {
      state: { locale: string };
    };
    assert.equal(fresh.state.locale, "zh-Hant");
    const broken = JSON.parse(rememberZhHantInPrefsJson("{")) as {
      state: { locale: string };
    };
    assert.equal(broken.state.locale, "zh-Hant");
  });

  it("boot script on / applies Traditional Chinese from the cookie and clears it", () => {
    const cases = ["en", "ja", "zh-Hans"] as const;
    for (const locale of cases) {
      const stored = JSON.stringify({
        state: { fontPx: 18, locale, saved: ["t-pterygium"] },
        version: 0,
      });
      const result = runBoot({
        pathname: "/",
        cookie: "eyesinfo-zh-hant=1",
        storage: stored,
      });
      const prefs = JSON.parse(result.prefs ?? "") as {
        state: { fontPx: number; locale: string; saved: string[] };
      };
      assert.equal(prefs.state.locale, "zh-Hant");
      assert.equal(prefs.state.fontPx, 18);
      assert.deepEqual(prefs.state.saved, ["t-pterygium"]);
      assert.equal(result.cookie, "");
      assert.equal(result.navigated, false);
    }

    const untouched = runBoot({
      pathname: "/",
      cookie: "",
      storage: JSON.stringify({ state: { locale: "en" }, version: 0 }),
    });
    assert.match(untouched.prefs ?? "", /"en"/);

    const topic = runBoot({
      pathname: "/t/d1",
      cookie: "eyesinfo-zh-hant=1",
      storage: JSON.stringify({ state: { locale: "ja" }, version: 0 }),
    });
    assert.match(topic.prefs ?? "", /"ja"/);
    assert.equal(topic.cookie, "eyesinfo-zh-hant=1");

    const empty = runBoot({ pathname: "/", cookie: "other=1; eyesinfo-zh-hant=1", storage: null });
    const created = JSON.parse(empty.prefs ?? "") as { state: { locale: string } };
    assert.equal(created.state.locale, "zh-Hant");
    assert.equal(empty.cookie, "");
  });
});

function runBoot(opts: { pathname: string; cookie: string; storage: string | null }): {
  cookie: string;
  prefs: string | null;
  navigated: boolean;
} {
  const store = new Map<string, string>();
  if (opts.storage != null) store.set(PREFS_STORAGE_KEY, opts.storage);
  let cookie = opts.cookie;
  let navigated = false;
  const context = {
    location: {
      pathname: opts.pathname,
      set href(value: string) {
        navigated = true;
        void value;
      },
    },
    document: {
      get cookie() {
        return cookie;
      },
      set cookie(value: string) {
        cookie = value.includes("Max-Age=0") ? "" : value.split(";")[0] ?? "";
      },
    },
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    },
  };
  vm.runInNewContext(ZH_HANT_HOME_BOOT_SCRIPT, context);
  return { cookie, prefs: store.get(PREFS_STORAGE_KEY) ?? null, navigated };
}

describe("head-only SEO copy", () => {
  it("overrides only the /t/t-pterygium title, and zh-Hans follows toHans", () => {
    const title = SEO_DESCRIPTIONS["/t/t-pterygium"]?.title;
    assert.equal(title?.zh, "翼狀胬肉：生活上遮陽｜護眼學堂");
    assert.equal(title?.en, undefined);
    assert.equal(title?.ja, undefined);
    assert.equal(toHans(title?.zh ?? ""), "翼状胬肉：生活上遮阳｜护眼学堂");
    assert.equal(SEO_DESCRIPTIONS["/t/d10"]?.title, undefined);
    assert.match(
      readFileSync(join(ROOT, "src/lib/seo-description.ts"), "utf8"),
      /toHans\(titles\.zh\)/,
    );
  });

  it("keeps longer descriptions in the head map and leaves English saved/legal as the visible lines", () => {
    const resources = SEO_DESCRIPTIONS["/resources"];
    assert.ok(resources);
    assert.equal(
      resources.zh,
      "延伸資料：列出香港政府、衞生署、香港眼科學會、美國眼科學會等外部病人教育連結，只供延伸閱讀。外部網站內容由其機構負責；本站與這些機構沒有從屬關係，亦不代表認可。",
    );
    assert.equal(
      toHans(resources.zh),
      "延伸资料：列出香港政府、卫生署、香港眼科学会、美国眼科学会等外部病人教育连结，只供延伸阅读。外部网站内容由其机构负责；本站与这些机构没有从属关系，亦不代表认可。",
    );
    assert.equal(
      resources.en,
      "Further reading: outside patient-education links from the Hong Kong Government, the Department of Health and eye-health organisations. For further reading only; this site does not endorse them.",
    );
    assert.equal(
      resources.ja,
      "関連情報：香港政府、衛生署、香港眼科学会、米国眼科学会などの外部の患者向け教育リンクを、参考用に掲載しています。外部サイトの内容は各機関の責任であり、本サイトはこれらの機関と所属関係がなく、推奨するものでもありません。",
    );
    assert.notEqual(resources.zh, UI["zh-Hant"].resourcesIntro);

    const saved = SEO_DESCRIPTIONS["/saved"];
    assert.ok(saved);
    assert.equal(
      saved.zh,
      "收藏頁：列出在這部裝置收藏的專題與工具，可離線重開，方便日後再讀。收藏只存在此裝置，不上載、不需要帳戶。",
    );
    assert.equal(
      toHans(saved.zh),
      "收藏页：列出在这部装置收藏的专题与工具，可离线重开，方便日后再读。收藏只存在此装置，不上载、不需要帐户。",
    );
    assert.equal(saved.en, UI.en.savedLead);
    assert.equal(
      saved.ja,
      "保存ページ：この端末に保存したトピックとツールがここに一覧され、オフラインでも開き直せます。保存内容はアップロードされず、アカウントも不要です。",
    );
    assert.notEqual(saved.zh, UI["zh-Hant"].savedLead);

    const legal = SEO_DESCRIPTIONS["/legal"];
    assert.ok(legal);
    assert.equal(
      legal.zh,
      "法律與專業守則：說明本教育網站依循的香港法例及守則，包括《不良廣告（醫藥）條例》（第231章）、《藥劑業及毒藥條例》（第138章）及醫務委員會《專業守則》，並列出版權、內容覆核與更正方法。並非法律意見。",
    );
    // OpenCC hk→cn leaves 覆 in 覆核. That is the zh-Hans head string.
    assert.equal(
      toHans(legal.zh),
      "法律与专业守则：说明本教育网站依循的香港法例及守则，包括《不良广告（医药）条例》（第231章）、《药剂业及毒药条例》（第138章）及医务委员会《专业守则》，并列出版权、内容覆核与更正方法。并非法律意见。",
    );
    assert.equal(legal.en, UI.en.legalIntro);
    assert.equal(
      legal.ja,
      "法令と職業倫理：本教育サイトが香港での利用を想定して依拠する法令・規範（不良広告（医薬）条例（第231章）、薬剤業及び毒物条例（第138章）、医師委員会「職業倫理規範」）と、著作権、内容の確認と訂正の方法を説明します。法律相談ではありません。",
    );
    assert.notEqual(legal.zh, UI["zh-Hant"].legalIntro);
  });
});
