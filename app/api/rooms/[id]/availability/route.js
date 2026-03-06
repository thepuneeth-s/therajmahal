import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/rooms/[id]/availability - supports UUID or slug
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    if (!checkIn || !checkOut) {
      return NextResponse.json({ error: "checkIn and checkOut dates are required" }, { status: 400 });
    }

    // Resolve slug to UUID if needed
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    let roomId = id;
    if (!isUUID) {
      const { data: room } = await supabase.from("rooms").select("id").eq("slug", id).single();
      if (!room) return NextResponse.json({ error: "Room not found" }, { status: 404 });
      roomId = room.id;
    }

    // Check for overlapping bookings
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("id, check_in, check_out, status")
      .eq("room_id", roomId)
      .neq("status", "cancelled")
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);

    if (error) throw error;

    const isAvailable = !bookings || bookings.length === 0;

    return NextResponse.json({ available: isAvailable, roomId, conflicts: bookings?.length || 0 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
