import { createFileRoute, redirect } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { ZhHantHomeRestore } from "@/components/zh-hant-home-restore";
import { rememberZhHantHomeLocale } from "@/lib/zh-hant-home-restore";
import {
  homeLangRedirectTarget,
  zhHantHomeClearCookie,
  zhHantHomeRedirectCookie,
} from "@/lib/home-lang-redirect";
import { pageHead, SEO_SITE_NAME } from "@/lib/page-seo";

export const Route = createFileRoute("/")({
  beforeLoad: ({ location }) => {
    const target = homeLangRedirectTarget(location.pathname, location.searchStr);
    if (!target) return;
    const setCookie = zhHantHomeRedirectCookie(location.pathname, location.searchStr);
    // A client navigation never applies Set-Cookie from this thrown response.
    // Write the preference now, and still attach the header for a document 308.
    if (setCookie && typeof document !== "undefined") {
      document.cookie = setCookie;
      rememberZhHantHomeLocale();
      document.cookie = zhHantHomeClearCookie();
    }
    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (setCookie) headers["Set-Cookie"] = setCookie;
    throw redirect({
      href: target,
      replace: true,
      statusCode: 308,
      headers,
    });
  },
  head: () =>
    pageHead({
      title: SEO_SITE_NAME,
      description:
        "香港眼科公眾教育：常見眼疾、專題單張與自我監察工具。不能代替與註冊眼科專科醫生的面診。",
      path: "/",
    }),
  component: function HomeIndex() {
    return (
      <>
        <ZhHantHomeRestore />
        <HomePage />
      </>
    );
  },
});
