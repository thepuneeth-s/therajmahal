import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/rooms/[id] - supports both UUID and slug
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    let query = supabase.from("rooms").select("*");
    query = isUUID ? query.eq("id", id) : query.eq("slug", id);

    const { data, error } = await query.single();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Room not found" }, { status: 404 });

    // Fetch approved reviews for the room
    const { data: reviews } = await supabase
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
    const { id } = await params;
    const body = await request.json();

    const { data, error } = await supabase
      .from("rooms")
      .update(body)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
