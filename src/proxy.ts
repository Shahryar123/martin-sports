import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";
import { ADMIN_ENABLED } from "@/lib/auth/admin-enabled";

/**
 * Guards /admin/**: unauthenticated visitors are redirected to
 * /admin/login. Runs on the Node.js runtime (Next.js 16 default for proxy),
 * so it's safe to use the same HMAC verification as the rest of the app.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin disabled: hide every /admin page (including login) behind a 404.
  if (!ADMIN_ENABLED) {
    return NextResponse.rewrite(new URL("/_admin-disabled", request.url), { status: 404 });
  }

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? verifySessionToken(token) : null;

  if (!session) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};
