import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/admin/guests - List all guest profiles
export async function GET(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("role", "guest")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ guests: data || [] });
  } catch (error) {
    console.error("Admin guest lookup failed:", error.message);
    return NextResponse.json({ error: "Unable to load guests" }, { status: 500 });
  }
}
