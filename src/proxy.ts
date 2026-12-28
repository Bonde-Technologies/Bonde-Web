import { NextResponse, type NextRequest } from "next/server";

import appLinks from "./config/public-app-links.json";

// Drop incoming query data before Next renders its navigation payload. The
// redirect stays on the current origin and validated read path; an incoming
// return URL is never used as a redirect destination.
export function proxy(request: NextRequest) {
  if (appLinks.paths.includes(request.nextUrl.pathname) && request.nextUrl.search) {
    const clean = new URL(request.nextUrl.pathname, request.nextUrl.origin);
    const response = NextResponse.redirect(clean, 307);
    response.headers.set("Referrer-Policy", "no-referrer");
    response.headers.set("Cache-Control", "no-store");
    return response;
  }
  return NextResponse.next();
}

export const config = { matcher: ["/app/:path*"] };
