import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

const editableFields = [
  "full_name",
  "phone",
  "avatar_url",
  "date_of_birth",
  "nationality",
  "address",
  "city",
  "state",
  "country",
  "zip_code",
  "preferences",
  "notification_email",
  "notification_sms",
  "notification_push",
];

export async function GET(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;

    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("id", auth.user.id)
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Profile read failed:", error.message);
    return NextResponse.json({ error: "Unable to load profile" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;
    const body = await request.json();
    const updates = Object.fromEntries(
      Object.entries(body || {}).filter(([field]) => editableFields.includes(field))
    );
    if (!Object.keys(updates).length) {
      return NextResponse.json({ error: "No editable profile fields provided" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("profiles")
      .update(updates)
      .eq("id", auth.user.id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Profile update failed:", error.message);
    return NextResponse.json({ error: "Unable to update profile" }, { status: 500 });
  }
}
