import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/auth-helpers-nextjs";

// Routes that require authentication
const protectedRoutes = ["/dashboard", "/admin"];
// Routes that should redirect to dashboard if already authenticated
const authRoutes = ["/login", "/register", "/forgot-password"];
// Admin-only routes
const adminRoutes = ["/admin"];

export async function middleware(req) {
  let res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return req.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              req.cookies.set(name, value);
            });
            res = NextResponse.next({ request: req });
            cookiesToSet.forEach(({ name, value, options }) => {
              res.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    const { data: { session } } = await supabase.auth.getSession();
    console.log(`[Middleware] ${pathname} — session: ${session ? session.user.id : "NONE"}`);

    // Check if accessing a protected route without auth
    const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
    if (isProtected && !session) {
      console.log(`[Middleware] ${pathname} — NO session, redirecting to /login`);
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check if accessing auth routes while already authenticated
    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
    if (isAuthRoute && session) {
      // Check if the logged-in user is admin — redirect to /admin instead of /dashboard
      const { createClient } = await import("@supabase/supabase-js");
      const svcClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );
      const { data: userProfile } = await svcClient
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      const dest = userProfile?.role === "admin" ? "/admin" : "/dashboard";
      console.log(`[Middleware] ${pathname} — session active, redirecting to ${dest}`);
      return NextResponse.redirect(new URL(dest, req.url));
    }

    // Check admin access using service_role to bypass RLS
    const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));
    if (isAdminRoute && session) {
      // Use a service_role client for the profile check (bypasses RLS)
      const { createClient } = await import("@supabase/supabase-js");
      const adminClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );
      const { data: profile } = await adminClient
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      console.log(`[Middleware] /admin — profile role: ${profile?.role || "NOT FOUND"}`);

      if (profile?.role !== "admin") {
        console.log(`[Middleware] /admin — NOT admin, redirecting to /dashboard`);
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      console.log(`[Middleware] /admin — admin confirmed, allowing through`);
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
