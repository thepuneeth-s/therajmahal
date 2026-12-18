import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMIN_MFA_COOKIE, createAdminMfaToken } from "@/lib/admin-mfa";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const MAX_ATTEMPTS = 5;

function matchesOTP(code, storedHash) {
  const secret = process.env.ADMIN_OTP_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || typeof code !== "string" || !/^\d{6}$/.test(code)) return false;
  const candidate = createHmac("sha256", secret).update(code).digest();
  const expected = Buffer.from(storedHash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

// POST /api/auth/admin-otp/verify — Verify the OTP code
export async function POST(request) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { error: "Email and OTP are required" },
        { status: 400 }
      );
    }

    if (!ADMIN_EMAIL) {
      return NextResponse.json({ error: "Admin login is not configured" }, { status: 503 });
    }
    if (email.toLowerCase() !== ADMIN_EMAIL) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    // Step 1: Find the latest unused OTP for this email
    const { data: otpRecord, error: otpError } = await supabaseAdmin
      .from("admin_otp")
      .select("*")
      .eq("email", email.toLowerCase())
      .eq("verified", false)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (otpError || !otpRecord) {
      return NextResponse.json(
        { error: "No OTP found. Please request a new one." },
        { status: 400 }
      );
    }

    // Step 2: Check if OTP has expired
    if (new Date(otpRecord.expires_at) < new Date()) {
      await supabaseAdmin
        .from("admin_otp")
        .update({ verified: true })
        .eq("id", otpRecord.id);

      return NextResponse.json(
        { error: "OTP has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // Step 3: Check attempt limit
    if (otpRecord.attempts >= MAX_ATTEMPTS) {
      await supabaseAdmin
        .from("admin_otp")
        .update({ verified: true })
        .eq("id", otpRecord.id);

      return NextResponse.json(
        { error: "Too many attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    // Step 4: Increment attempts
    await supabaseAdmin
      .from("admin_otp")
      .update({ attempts: otpRecord.attempts + 1 })
      .eq("id", otpRecord.id);

    // Step 5: Verify OTP code
    if (!matchesOTP(otp.trim(), otpRecord.otp_code)) {
      const remaining = MAX_ATTEMPTS - (otpRecord.attempts + 1);
      return NextResponse.json(
        { error: `Invalid OTP. ${remaining} attempt${remaining !== 1 ? "s" : ""} remaining.` },
        { status: 401 }
      );
    }

    // Step 6: Mark OTP as verified
    await supabaseAdmin
      .from("admin_otp")
      .update({ verified: true })
      .eq("id", otpRecord.id);

    const { data: adminProfile, error: adminProfileError } = await supabaseAdmin
      .from("profiles")
      .select("id, email, role")
      .eq("email", ADMIN_EMAIL)
      .single();
    if (adminProfileError) throw adminProfileError;
    const { data: userResult, error: userError } = await supabaseAdmin.auth.admin.getUserById(adminProfile.id);
    if (userError) throw userError;
    const adminUser = userResult?.user;

    if (!adminUser) {
      return NextResponse.json(
        { error: "Admin user not found" },
        { status: 404 }
      );
    }

    // Get admin profile
    if (adminProfile.role !== "admin") {
      return NextResponse.json({ error: "This account does not have admin privileges" }, { status: 403 });
    }

    const { token, maxAge } = await createAdminMfaToken(adminUser.id);
    const response = NextResponse.json({
      success: true,
      message: "OTP verified successfully",
      user: {
        id: adminUser.id,
        email: adminUser.email,
        role: adminProfile.role,
      },
      profile: adminProfile,
    });
    response.cookies.set(ADMIN_MFA_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge,
    });
    return response;
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json(
      { error: "Verification failed. Please try again." },
      { status: 500 }
    );
  }
}
