import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { getToken } from "next-auth/jwt";
import { isAdminMfaVerified } from "@/lib/admin-mfa";

// Routes that require authentication
const protectedRoutes = ["/dashboard", "/admin"];
// Routes that should redirect to dashboard if already authenticated
const authRoutes = ["/login", "/register", "/forgot-password"];
// Admin-only routes
const adminRoutes = ["/admin"];

export async function proxy(req) {
  let res = NextResponse.next();
  const pathname = req.nextUrl.pathname;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  try {
    const provider = process.env.NEXT_PUBLIC_AUTH_PROVIDER || "supabase";
    let userId = null;
    if (provider === "nextauth") {
      if (!process.env.NEXTAUTH_SECRET) throw new Error("NextAuth is not configured");
      const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
      userId = token?.sub || null;
    } else if (provider === "supabase") {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
          cookies: {
            getAll() {
              return req.cookies.getAll();
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) => req.cookies.set(name, value));
              res = NextResponse.next({ request: req });
              cookiesToSet.forEach(({ name, value, options }) => {
                res.cookies.set(name, value, options);
              });
            },
          },
        }
      );
      const { data, error } = await supabase.auth.getUser();
      if (error && error.name !== "AuthSessionMissingError") throw error;
      userId = data.user?.id || null;
    } else {
      throw new Error("Unsupported authentication provider");
    }

    if (isProtected && !userId) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (isAuthRoute && userId) {
      const { createClient } = await import("@supabase/supabase-js");
      const svcClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );
      const { data: userProfile, error } = await svcClient
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();
      if (error) throw error;
      if (userProfile?.role === "admin" && !(await isAdminMfaVerified(req, userId))) {
        return res;
      }
      const dest = userProfile?.role === "admin" ? "/admin" : "/dashboard";
      return NextResponse.redirect(new URL(dest, req.url));
    }

    if (isAdminRoute && userId) {
      const { createClient } = await import("@supabase/supabase-js");
      const adminClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );
      const { data: profile, error: profileError } = await adminClient
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();
      if (profileError) throw profileError;
      if (profile?.role !== "admin") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      if (!(await isAdminMfaVerified(req, userId))) {
        return NextResponse.redirect(new URL("/login?mfa=required", req.url));
      }
    }
  } catch (error) {
    console.error("Authentication middleware failed:", error.message);
    if (isProtected) {
      return NextResponse.redirect(new URL("/login?error=auth_unavailable", req.url));
    }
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
    "/api/bookings/:path*",
    "/api/profile",
    "/api/admin/:path*",
    "/api/rooms/:path*",
    "/api/reviews/:path*",
    "/api/email/send",
  ],
};
