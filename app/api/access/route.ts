import { NextResponse } from "next/server";
import { ACCESS_COOKIE, accessToken } from "@/lib/access";

export async function POST(request: Request) {
  const code = process.env.SITE_ACCESS_CODE;
  if (!code) {
    return NextResponse.json({ error: "Access gate is not configured" }, { status: 503 });
  }

  let body: { code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const submitted = (body.code ?? "").trim();
  if (!submitted || submitted !== code.trim()) {
    return NextResponse.json({ error: "Incorrect access code" }, { status: 401 });
  }

  const token = await accessToken(code);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}
