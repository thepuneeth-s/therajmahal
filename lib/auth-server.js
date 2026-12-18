import { getToken } from "next-auth/jwt";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { isAdminMfaVerified } from "@/lib/admin-mfa";

export function getAuthProvider() {
  const provider = process.env.NEXT_PUBLIC_AUTH_PROVIDER || "supabase";
  if (provider !== "supabase" && provider !== "nextauth") {
    throw new Error("AUTH_PROVIDER must be either 'supabase' or 'nextauth'");
  }
  return provider;
}

export async function getAuthContext(request) {
  let user;

  if (getAuthProvider() === "nextauth") {
    if (!process.env.NEXTAUTH_SECRET) {
      throw new Error("NEXTAUTH_SECRET is required when AUTH_PROVIDER=nextauth");
    }

    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.sub) return null;
    user = { id: token.sub, email: token.email };
  } else {
    const authClient = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return request.cookies?.getAll?.() || [];
          },
          setAll() {},
        },
      }
    );
    const { data, error } = await authClient.auth.getUser();
    if (error || !data.user) return null;
    user = data.user;
  }

  const { data: profile, error } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;
  return { user, profile, role: profile?.role || "guest" };
}

export async function authorizeRequest(request, { admin = false } = {}) {
  const auth = await getAuthContext(request);
  if (!auth) {
    return {
      auth: null,
      response: NextResponse.json({ error: "Authentication required" }, { status: 401 }),
    };
  }
  if (admin && auth.role !== "admin") {
    return {
      auth: null,
      response: NextResponse.json({ error: "Admin access required" }, { status: 403 }),
    };
  }
  if (admin && !(await isAdminMfaVerified(request, auth.user.id))) {
    return {
      auth: null,
      response: NextResponse.json({ error: "Admin email verification required" }, { status: 403 }),
    };
  }
  return { auth, response: null };
}
