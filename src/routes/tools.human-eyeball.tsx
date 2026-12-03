import { createFileRoute, redirect } from "@tanstack/react-router";
import { hrefWithLang, localeFromSearch } from "@/lib/locale-path";

/** Old atlas URL. Locale stays on `?lang=` and lands on 眼圖. */
export const Route = createFileRoute("/tools/human-eyeball")({
  beforeLoad: ({ location }) => {
    const locale = localeFromSearch(location.search) ?? "zh-Hant";
    throw redirect({
      href: hrefWithLang("/tools/map", locale),
      replace: true,
      statusCode: 308,
    });
  },
});
