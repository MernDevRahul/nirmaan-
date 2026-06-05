import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("nirmantoken");
  // Don't redirect when visiting the login page itself to avoid a redirect loop
  const pathname = req.nextUrl.pathname;
  if (
    pathname.startsWith("/admin") &&
    !token &&
    !pathname.startsWith("/admin/login")
  ) {
    return NextResponse.redirect(
      new URL("/admin/login", req.url)
    );
  }

  return NextResponse.next();
}