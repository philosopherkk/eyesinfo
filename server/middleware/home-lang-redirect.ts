/**
 * HTTP 308 for homepage `?lang=` variants. Nitro registers this on
 * Vercel builds (`serverDir` in vite.config.ts). Vite dev has no Nitro
 * middleware; the `/` route `beforeLoad` throws the same 308 there.
 * Query is dropped so `/?lang=zh-Hant` does not redirect to itself.
 * That Traditional Chinese hop also sets a short-lived cookie the
 * homepage reads after it lands on `/`.
 */
import { homeLangRedirectResponse } from "../../src/lib/home-lang-redirect";

interface HomeLangEvent {
  url: URL;
  req: { method: string };
}

export default function homeLangRedirect(
  event: HomeLangEvent,
  next: () => unknown,
): unknown {
  const response = homeLangRedirectResponse(event.req.method ?? "GET", event.url);
  if (!response) return next();
  return response;
}
