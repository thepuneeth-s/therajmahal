import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

// Routes that require authentication
const protectedRoutes = ["/dashboard", "/admin"];
// Routes that should redirect to dashboard if already authenticated
const authRoutes = ["/login", "/register", "/forgot-password"];
// Admin-only routes
const adminRoutes = ["/admin"];

export async function middleware(req) {
  const res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  try {
    const supabase = createMiddlewareClient({ req, res });
    const { data: { session } } = await supabase.auth.getSession();

    // Check if accessing a protected route without auth
    const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
    if (isProtected && !session) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check if accessing auth routes while already authenticated
    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
    if (isAuthRoute && session) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // Check admin access
    const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));
    if (isAdminRoute && session) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (profile?.role !== "admin") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }
  } catch (error) {
    // If Supabase is not configured, allow access (development)
    console.warn("Middleware auth check skipped:", error.message);
  }

  return res;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
