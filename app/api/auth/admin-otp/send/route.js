import { createHmac, randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getResendClient } from "@/lib/resend";

// Admin email — only this email can trigger admin OTP
const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();

function hashOTP(code) {
  const secret = process.env.ADMIN_OTP_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new Error("ADMIN_OTP_SECRET or SUPABASE_SERVICE_ROLE_KEY is required");
  return createHmac("sha256", secret).update(code).digest("hex");
}

// POST /api/auth/admin-otp/send — Send OTP to admin email after password verification
export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }
    if (!ADMIN_EMAIL) {
      return NextResponse.json({ error: "Admin login is not configured" }, { status: 503 });
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "Admin OTP email delivery is not configured" }, { status: 503 });
    }

    // Only allow the admin email
    if (email.toLowerCase() !== ADMIN_EMAIL) {
      return NextResponse.json(
        { error: "Unauthorized. Admin access only." },
        { status: 403 }
      );
    }

    // Step 1: Verify password with Supabase Auth (use a separate client to avoid session issues)
    const { createClient } = await import("@supabase/supabase-js");
    const authClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    const { data: authData, error: authError } =
      await authClient.auth.signInWithPassword({ email, password });

    if (authError) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Step 2: Verify user has admin role in profiles (use service_role client to bypass RLS)
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      // Sign out the session we just created
      await authClient.auth.signOut().catch(() => {});
      return NextResponse.json(
        { error: "This account does not have admin privileges" },
        { status: 403 }
      );
    }

    // Step 3: Invalidate any previous unused OTPs for this email
    await supabaseAdmin
      .from("admin_otp")
      .update({ verified: true })
      .eq("email", email.toLowerCase())
      .eq("verified", false);

    // Step 4: Generate new OTP (expires in 5 minutes)
    const otpCode = String(randomInt(100000, 1000000));
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

    const { error: otpError } = await supabaseAdmin.from("admin_otp").insert({
      email: email.toLowerCase(),
      otp_code: hashOTP(otpCode),
      expires_at: expiresAt,
      verified: false,
      attempts: 0,
    });

    if (otpError) {
      console.error("OTP insert error:", otpError);
      return NextResponse.json(
        { error: "Failed to generate OTP. Please try again." },
        { status: 500 }
      );
    }

    // Step 5: Send OTP via email using Resend
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const logoUrl = `${appUrl}/rajmahal-logo.png`;

    try {
      const emailResult = await getResendClient().emails.send({
        from: process.env.EMAIL_FROM || "The Rajmahal Grand <onboarding@resend.dev>",
        to: email,
        subject: "🔐 Admin Login OTP — The Rajmahal Grand",
        html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
  </style>
  <!--[if mso]>
  <style>body,table,td{font-family:Georgia,serif!important}</style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#0D0D0D;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0D0D0D;padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.4);">
          
          <!-- Header with gradient -->
          <tr>
            <td style="background:linear-gradient(145deg,#1a0a0a 0%,#2d0a0a 40%,#0D0D0D 100%);padding:40px 30px 30px;text-align:center;border-bottom:2px solid #D4AF37;">
              
              <!-- Logo -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 18px;">
                <tr>
                  <td style="width:72px;height:72px;border-radius:50%;border:2px solid #D4AF37;overflow:hidden;text-align:center;">
                    <img src="${logoUrl}" alt="R" width="72" height="72" style="display:block;width:72px;height:72px;border-radius:50%;object-fit:cover;" />
                  </td>
                </tr>
              </table>
              
              <!-- Title — Cinzel Decorative with Georgia fallback -->
              <h1 style="margin:0;font-family:'Cinzel Decorative','Cinzel','Georgia',serif;font-size:26px;font-weight:400;letter-spacing:6px;color:#D4AF37;text-transform:uppercase;">
                The Rajmahal Grand
              </h1>
              
              <!-- Tagline — Cormorant Garamond italic -->
              <p style="margin:10px 0 0;font-family:'Cormorant Garamond','Georgia',serif;font-size:13px;letter-spacing:3px;color:#FAF0E6;text-transform:uppercase;opacity:0.7;font-style:italic;">
                Where Every Guest is Royalty
              </p>
              
              <!-- Badge — Cinzel -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto 0;">
                <tr>
                  <td style="background-color:rgba(212,175,55,0.15);border:1px solid rgba(212,175,55,0.3);border-radius:20px;padding:6px 18px;">
                    <p style="margin:0;font-family:'Cinzel','Georgia',serif;font-size:10px;letter-spacing:3px;color:#D4AF37;text-transform:uppercase;font-weight:600;">
                      &#128272; Admin Verification
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="background-color:#FAF0E6;padding:40px 35px;">
              
              <!-- Greeting — Cinzel -->
              <p style="margin:0 0 8px;font-family:'Cinzel','Georgia',serif;font-size:16px;color:#1a1a1a;text-align:center;">
                Welcome back, <strong style="color:#8B0000;">Admin</strong>
              </p>
              <p style="margin:0 0 30px;font-family:'Cormorant Garamond','Georgia',serif;font-size:15px;color:#666;text-align:center;">
                Your admin login verification code is:
              </p>
              
              <!-- OTP Code Box -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 25px;">
                <tr>
                  <td style="background:linear-gradient(145deg,#0D0D0D,#1a1a2e);border-radius:12px;padding:4px;box-shadow:0 4px 20px rgba(0,0,0,0.2);">
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background:linear-gradient(145deg,#0D0D0D,#1a1a2e);border-radius:10px;padding:18px 32px;border:1px solid rgba(212,175,55,0.3);">
                          <p style="margin:0;font-family:'Courier New',monospace;font-size:38px;font-weight:bold;letter-spacing:14px;color:#D4AF37;text-align:center;">
                            ${otpCode}
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <!-- Timer -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 25px;">
                <tr>
                  <td style="background-color:#fff;border:1px solid #e0d5c4;border-radius:8px;padding:10px 20px;text-align:center;">
                    <p style="margin:0;font-family:'Cormorant Garamond','Georgia',serif;font-size:14px;color:#666;">
                      &#9201; This code expires in <strong style="color:#8B0000;">5 minutes</strong>
                    </p>
                  </td>
                </tr>
              </table>
              
              <!-- Divider -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;">
                <tr>
                  <td style="border-top:1px solid rgba(212,175,55,0.3);font-size:1px;height:1px;">&nbsp;</td>
                </tr>
              </table>
              
              <!-- Security notice -->
              <p style="margin:0 0 5px;font-family:'Cormorant Garamond','Georgia',serif;font-size:12px;color:#999;text-align:center;">
                If you did not request this code, please secure your account immediately.
              </p>
              <p style="margin:0;font-family:'Cormorant Garamond','Georgia',serif;font-size:12px;color:#999;text-align:center;">
                This is an automated message — do not reply to this email.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background:linear-gradient(145deg,#1a0a0a,#0D0D0D);padding:25px 30px;text-align:center;border-top:2px solid #D4AF37;">
              <p style="margin:0 0 6px;font-family:'Cinzel Decorative','Cinzel','Georgia',serif;font-size:15px;color:#D4AF37;font-style:normal;">
                The Rajmahal Grand Hotels
              </p>
              <p style="margin:0 0 12px;font-family:'Cinzel','Georgia',serif;font-size:10px;letter-spacing:2px;color:rgba(250,240,230,0.4);text-transform:uppercase;">
                Heritage &#10022; Luxury &#10022; Royalty
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>
                  <td style="width:40px;border-top:1px solid rgba(212,175,55,0.3);">&nbsp;</td>
                  <td style="padding:0 10px;">
                    <p style="margin:0;font-family:'Georgia',serif;font-size:9px;color:rgba(250,240,230,0.3);letter-spacing:1px;">&#10022;</p>
                  </td>
                  <td style="width:40px;border-top:1px solid rgba(212,175,55,0.3);">&nbsp;</td>
                </tr>
              </table>
              <p style="margin:10px 0 0;font-family:'Cormorant Garamond','Georgia',serif;font-size:9px;color:rgba(250,240,230,0.25);">
                &copy; ${new Date().getFullYear()} The Rajmahal Grand. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
        `,
      });
      if (emailResult.error) throw new Error(emailResult.error.message);
    } catch (emailError) {
      console.error("Email send error:", emailError);
      await supabaseAdmin.from("admin_otp").update({ verified: true }).eq("email", email.toLowerCase()).eq("verified", false);
      return NextResponse.json({ error: "Unable to deliver the verification email" }, { status: 503 });
    }

    return NextResponse.json({
      success: true,
      message: "OTP sent to your email address",
      // Store the session temporarily — will be returned after OTP verification
      tempSessionToken: authData.session.access_token,
    });
  } catch (error) {
    console.error("Admin OTP send error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
