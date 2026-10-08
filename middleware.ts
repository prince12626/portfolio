import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Only protect /dashboard route (not /dashboard/login)
  if (pathname === "/dashboard") {
    const authCookie = request.cookies.get("dashboard-auth");

    if (!authCookie) {
      return NextResponse.redirect(new URL("/dashboard/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
