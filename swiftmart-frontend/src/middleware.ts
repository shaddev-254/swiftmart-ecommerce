import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const isProtectedRoute = req.nextUrl.pathname.startsWith("/account");

  // If no token and trying to access protected route
  if (!token && isProtectedRoute) {
    const redirectUrl = new URL("/login", req.url);
    redirectUrl.searchParams.set("from", req.nextUrl.pathname); // Remember where they were
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*"], // Protect all /account pages
};
