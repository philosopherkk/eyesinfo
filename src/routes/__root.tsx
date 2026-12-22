import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AppShell } from "@/components/app-shell";
import { BackToTop } from "@/components/back-to-top";
import { HeaderClearance } from "@/components/header-clearance";
import { LangSearchSync } from "@/components/lang-search-sync";
import appCss from "../styles.css?url";
import { PUBLIC_ORIGIN, COPYRIGHT_LINE, COPYRIGHT_YEAR, COPYRIGHT_HOLDER } from "@/lib/site";
import { SEO_SITE_NAME } from "@/lib/page-seo";
import { ZH_HANT_HOME_BOOT_SCRIPT } from "@/lib/home-lang-redirect";
import { THEME_BOOT_SCRIPT, THEME_COLOR_LIGHT } from "@/lib/theme";
import { LAYOUT_BOOT_SCRIPT } from "@/lib/layout-mode";
import { htmlLangForLocale, resolveLocaleFromLocation } from "@/lib/locale-path";

const APP_NAME = SEO_SITE_NAME;
const APP_DESC =
  "香港眼科公眾教育：常見眼疾、專題單張與自我監察工具。不能代替與註冊眼科專科醫生的面診。可加到 iPhone 與 Android 主畫面。";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1",
      },
      { title: APP_NAME },
      { name: "description", content: APP_DESC },
      { name: "theme-color", content: THEME_COLOR_LIGHT },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: APP_NAME },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "copyright", content: COPYRIGHT_LINE },
      { name: "application-name", content: APP_NAME },
      // og:title / og:description are set per-route via pageHead() — root must
      // not emit them (TanStack concatenates property= tags without reliable
      // child override, so crawlers would keep the home defaults).
      { property: "og:site_name", content: APP_NAME },
    ],
    // Canonical is set per-route via pageHead() — root must not emit one
    // (TanStack concatenates links without deduping rel=canonical).
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Root,
});

function Root() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const search = useRouterState({ select: (s) => s.location.search });
  const locale =
    resolveLocaleFromLocation(pathname, search as Record<string, unknown>) ?? "zh-Hant";
  const htmlLang = htmlLangForLocale(locale);

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        {/* FOUC-safe theme boot: localStorage → prefers-color-scheme → light */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        {/* FOUC-safe layout boot: localStorage → data-layout (auto|mobile|desktop) */}
        <script dangerouslySetInnerHTML={{ __html: LAYOUT_BOOT_SCRIPT }} />
        {/* After /?lang=zh-Hant 308s to /, remember Traditional Chinese before prefs rehydrate. */}
        <script dangerouslySetInnerHTML={{ __html: ZH_HANT_HOME_BOOT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: APP_NAME,
              url: PUBLIC_ORIGIN,
              description: APP_DESC,
              inLanguage: ["zh-Hant", "zh-Hans", "en", "ja"],
              copyrightHolder: { "@type": "Organization", name: COPYRIGHT_HOLDER },
              copyrightYear: COPYRIGHT_YEAR,
              isAccessibleForFree: true,
              educationalUse: "public health education",
              publishingPrinciples: `${PUBLIC_ORIGIN}/legal`,
            }),
          }}
        />
        <PreviewHostBridge />
        <LangSearchSync />
        <AuthProvider>
          <AppShell>
            <Outlet />
          </AppShell>
          <HeaderClearance />
          <BackToTop />
        </AuthProvider>
        {/* Vercel Web Analytics only — cookieless, same-origin /_vercel/insights */}
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}
