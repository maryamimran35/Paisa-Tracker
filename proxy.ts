// proxy.ts runs BEFORE a page loads. It is the first check, not the only one:
// every Server Component, Server Action and Route Handler checks the session again.
import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const path = nextUrl.pathname;
  const user = req.auth?.user;

  const isProtected = path.startsWith("/dashboard") || path.startsWith("/admin");

  // 1. Logged-out users are sent to /login, and come back to this page after logging in.
  if (!user && isProtected) {
    const loginUrl = new URL("/login", nextUrl);
    loginUrl.searchParams.set("callbackUrl", path + nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Logged-in users do not need the login or register pages.
  if (user && (path === "/login" || path === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  // 3. Only admins can open /admin. Everyone else sees a 403 page.
  if (path.startsWith("/admin") && user?.role !== "ADMIN") {
    return NextResponse.rewrite(new URL("/forbidden", nextUrl), { status: 403 });
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/register"],
};
