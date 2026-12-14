/**
 * HTTP 308 for homepage `?lang=` variants. Nitro registers this on
 * Vercel builds (`serverDir` in vite.config.ts). Vite dev has no Nitro
 * middleware; the `/` route `beforeLoad` throws the same 308 there.
 * Query is dropped so `/?lang=zh-Hant` does not redirect to itself.
 */
import { homeLangRedirectTarget } from "../../src/lib/home-lang-redirect";

interface HomeLangEvent {
  url: URL;
  req: { method: string };
}

export default function homeLangRedirect(
  event: HomeLangEvent,
  next: () => unknown,
): unknown {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();
  const target = homeLangRedirectTarget(event.url.pathname, event.url.search);
  if (!target) return next();
  return new Response(null, {
    status: 308,
    headers: { Location: target },
  });
}
