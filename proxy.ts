import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, canAccessRoles, verifySessionToken } from "@/lib/auth/token";
import type { Role } from "@/lib/auth/types";

const RULES: Array<{ prefix: string; roles: Role[] }> = [
  { prefix: "/conta", roles: ["client"] },
  { prefix: "/admin", roles: ["admin", "it"] },
  { prefix: "/it", roles: ["it"] },
];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const rule = RULES.find((r) => pathname === r.prefix || pathname.startsWith(`${r.prefix}/`));
  if (!rule) return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (!canAccessRoles(session.roles, rule.roles)) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/conta/:path*", "/admin/:path*", "/it/:path*"],
};
