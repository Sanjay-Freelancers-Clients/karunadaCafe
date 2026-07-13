import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken } from "@/lib/access";

const PUBLIC = ["/access", "/api/access", "/logo.png"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    PUBLIC.some((p) => pathname === p || pathname.startsWith(p + "/")) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon")
  ) {
    const headers = new Headers(request.headers);
    if (pathname === "/access") headers.set("x-access-gate", "1");
    return NextResponse.next({ request: { headers } });
  }

  const code = process.env.SITE_ACCESS_CODE;
  if (!code) {
    // No code configured — leave site open (local/dev without gate)
    return NextResponse.next();
  }

  const expected = await accessToken(code);
  const cookie = request.cookies.get(ACCESS_COOKIE)?.value;

  if (cookie === expected) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/access";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
