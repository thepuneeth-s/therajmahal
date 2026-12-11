import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// POST /api/auth/register
export async function POST(request) {
  try {
    const { email, password, name, phone } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    // Use admin API to create user (auto-confirms email)
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: name,
        phone: phone || null,
      },
    });

    if (authError) {
      // Handle duplicate email
      if (authError.message?.includes("already been registered") || authError.message?.includes("already exists")) {
        return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
      }
      throw authError;
    }

    // Create profile record
    if (authData.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: authData.user.id,
        full_name: name,
        email,
        phone: phone || null,
        role: "guest",
        loyalty_tier: "Bronze",
        loyalty_points: 0,
      });

      if (profileError) {
        console.error("Profile creation error:", profileError.message);
      }
    }

    return NextResponse.json({
      user: authData.user,
      message: "Registration successful!",
    }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
