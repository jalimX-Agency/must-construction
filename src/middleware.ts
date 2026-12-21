import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

// Site public seulement : l'API, le back-office (/admin) et l'espace client (/suivi) ne sont pas traduits par URL
export const config = { matcher: ["/((?!api|admin|suivi|_next|_vercel|.*\\..*).*)"] };
