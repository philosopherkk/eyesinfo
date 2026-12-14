import { createFileRoute, redirect } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { homeLangRedirectTarget } from "@/lib/home-lang-redirect";
import { pageHead, SEO_SITE_NAME } from "@/lib/page-seo";

export const Route = createFileRoute("/")({
  beforeLoad: ({ location }) => {
    const target = homeLangRedirectTarget(location.pathname, location.searchStr);
    if (!target) return;
    throw redirect({ href: target, replace: true, statusCode: 308 });
  },
  head: () =>
    pageHead({
      title: SEO_SITE_NAME,
      description:
        "香港眼科公眾教育：常見眼疾、專題單張與自我監察工具。不能代替與註冊眼科專科醫生的面診。",
      path: "/",
    }),
  component: HomePage,
});
