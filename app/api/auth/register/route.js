import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// POST /api/auth/register
export async function POST(request) {
  try {
    const { email, password, name, phone } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 });
    }


    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          phone: phone || null,
        },
      },
    });

    if (authError) throw authError;

    // Create profile record
    if (authData.user) {
      await supabase.from("profiles").insert({
        id: authData.user.id,
        full_name: name,
        email,
        phone: phone || null,
        loyalty_tier: "Bronze",
        loyalty_points: 0,
      });
    }

    return NextResponse.json({
      user: authData.user,
      message: "Registration successful. Please check your email for verification.",
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
