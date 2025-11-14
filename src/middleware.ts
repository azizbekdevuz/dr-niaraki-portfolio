import { NextRequest, NextResponse } from "next/server";

/**
 * Middleware for protecting admin routes
 * Requires authentication for all /admin/* routes except /admin/login
 * 
 * Note: This runs in Edge runtime, so we check the session cookie directly
 * rather than importing auth which has Node.js dependencies
 * 
 * Runtime: experimental-edge - required for Next.js 15
 */
export const runtime = "experimental-edge";

export async function middleware(req: NextRequest) {
  // Allow access to login page without authentication
  if (req.nextUrl.pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Check for NextAuth session cookie
  // NextAuth v5 uses 'authjs.session-token' or 'next-auth.session-token' cookie name
  const sessionToken = req.cookies.get("authjs.session-token") || 
                       req.cookies.get("next-auth.session-token") ||
                       req.cookies.get("__Secure-authjs.session-token") ||
                       req.cookies.get("__Host-authjs.session-token");

  // If no session token, redirect to login
  if (!sessionToken) {
    const loginUrl = new URL("/admin/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Session token exists, allow request to proceed
  // The actual session validation will happen in the API routes/pages
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
