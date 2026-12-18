import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase as publicSupabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/rooms/[id] - supports both UUID and slug
export async function GET(request, { params }) {
  try {
    if (!isSupabaseConfigured) {
      return NextResponse.json({ error: "Public room data is not configured" }, { status: 503 });
    }

    const { id } = await params;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    let query = publicSupabase.from("rooms").select("*");
    query = isUUID ? query.eq("id", id) : query.eq("slug", id);

    const { data, error } = await query.single();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Room not found" }, { status: 404 });

    // Fetch approved reviews for the room
    const { data: reviews } = await publicSupabase
      .from("reviews")
      .select("*, profiles(full_name)")
      .eq("room_id", data.id)
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(10);

    return NextResponse.json({ ...data, reviews: reviews || [] });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH /api/rooms/[id]
export async function PATCH(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { id } = await params;
    const body = await request.json();
    const fields = ["name", "slug", "type", "description", "short_description", "base_price", "weekend_price", "capacity", "size_sqft", "bed_type", "floor", "view", "status", "amenities", "features", "images", "thumbnail", "is_featured", "sort_order"];
    if (!body || Object.keys(body).length === 0 || Object.keys(body).some((field) => !fields.includes(field))) {
      return NextResponse.json({ error: "Room update contains unsupported fields" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("rooms")
      .update(body)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Room update failed:", error.message);
    return NextResponse.json({ error: "Unable to update room" }, { status: 500 });
  }
}
