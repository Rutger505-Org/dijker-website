import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - /_next, /_vercel (internals)
  // - files with an extension (e.g. /favicon.ico, /logo.webp)
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
