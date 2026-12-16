import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { LANDING_ONLY_PATHS, routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// "de" y "nl" existen solo para las landings de Ads (ver routing.ts). Dos
// guardas para que nadie acabe en una página que no existe en esos idiomas:
// 1. Una URL /de/… o /nl/… que no sea su landing redirige a la web en inglés.
// 2. Si la detección de idioma de next-intl (Accept-Language o cookie) manda
//    a /de o /nl, la redirección se cambia a /en.
const SOLO_LANDING = /^\/(de|nl)(\/.*)?$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const m = pathname.match(SOLO_LANDING);
  if (m) {
    const resto = (m[2] ?? "").replace(/\/$/, "");
    if (!LANDING_ONLY_PATHS[m[1]]?.includes(resto)) {
      return NextResponse.redirect(new URL("/en", request.url));
    }
  }

  const response = intl(request);
  const location = response.headers.get("location");
  if (location) {
    const destino = new URL(location, request.url);
    if (SOLO_LANDING.test(destino.pathname)) {
      destino.pathname = destino.pathname.replace(/^\/(de|nl)/, "/en");
      const redir = NextResponse.redirect(destino, response.status);
      redir.cookies.set("NEXT_LOCALE", "en", { path: "/", sameSite: "lax" });
      return redir;
    }
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
