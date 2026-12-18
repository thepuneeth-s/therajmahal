import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// POST /api/auth/register
export async function POST(request) {
  try {
    const { email, password, name, phone } = await request.json();

    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254
      || typeof password !== "string" || typeof name !== "string" || !name.trim()
      || name.trim().length > 120 || (phone != null && (typeof phone !== "string" || phone.length > 40))) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 });
    }

    if (password.length < 8 || password.length > 128) {
      return NextResponse.json({ error: "Password must be between 8 and 128 characters" }, { status: 400 });
    }

    // Use admin API to create user (auto-confirms email)
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: email.trim().toLowerCase(),
      password,
      email_confirm: true,
      user_metadata: {
        full_name: name.trim(),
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
      const { error: profileError } = await supabase.from("profiles").upsert({
        id: authData.user.id,
        full_name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
      }, { onConflict: "id" });

      if (profileError) {
        console.error("Unable to upsert registration profile:", profileError.message);
        const { error: deleteError } = await supabase.auth.admin.deleteUser(authData.user.id);
        if (deleteError) console.error("Unable to roll back unprovisioned account:", deleteError.message);
        throw new Error("Unable to create the account profile");
      }
    }

    return NextResponse.json({
      user: authData.user,
      message: "Registration successful!",
    }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error.message);
    return NextResponse.json({ error: error.message || "Unable to register" }, { status: 500 });
  }
}
