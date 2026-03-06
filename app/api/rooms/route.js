import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/rooms - List all rooms with optional filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    const showAll = searchParams.get("all") === "true"; // admin view

    let query = supabase.from("rooms").select("*");
    if (!showAll) query = query.eq("status", "available");

    if (type) query = query.eq("type", type);
    if (minPrice) query = query.gte("base_price", parseInt(minPrice));
    if (maxPrice) query = query.lte("base_price", parseInt(maxPrice));

    const { data, error } = await query.order("sort_order", { ascending: true });

    if (error) throw error;

    // If date filters provided, exclude rooms with conflicting bookings
    if (checkIn && checkOut && data) {
      const { data: conflicting } = await supabase
        .from("bookings")
        .select("room_id")
        .neq("status", "cancelled")
        .lt("check_in", checkOut)
        .gt("check_out", checkIn);

      const conflictIds = new Set((conflicting || []).map((b) => b.room_id));
      const available = data.filter((r) => !conflictIds.has(r.id));
      return NextResponse.json(available);
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
