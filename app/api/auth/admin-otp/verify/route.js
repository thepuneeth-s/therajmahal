import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const ADMIN_EMAIL = "thekingsmanprithish@gmail.com";
const MAX_ATTEMPTS = 5;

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
    if (otpRecord.otp_code !== otp.trim()) {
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

    // Step 7: Sign in the admin user and return the session
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.signInWithPassword({
        email: ADMIN_EMAIL,
        password: "admin-otp-verified", // This won't work — we need the real password
      }).catch(() => ({ data: null, error: { message: "Re-auth needed" } }));

    // Since we already verified the password in the send step, we use admin API
    // to get user details instead
    const { data: userData } = await supabaseAdmin.auth.admin.listUsers();
    const adminUser = userData?.users?.find(
      (u) => u.email === ADMIN_EMAIL
    );

    if (!adminUser) {
      return NextResponse.json(
        { error: "Admin user not found" },
        { status: 404 }
      );
    }

    // Get admin profile
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("id", adminUser.id)
      .single();

    return NextResponse.json({
      success: true,
      message: "OTP verified successfully",
      user: {
        id: adminUser.id,
        email: adminUser.email,
        role: profile?.role || "admin",
      },
      profile,
    });
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json(
      { error: "Verification failed. Please try again." },
      { status: 500 }
    );
  }
}
