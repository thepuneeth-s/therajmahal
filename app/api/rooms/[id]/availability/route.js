import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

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
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const parsedIn = new Date(`${checkIn}T00:00:00.000Z`);
    const parsedOut = new Date(`${checkOut}T00:00:00.000Z`);
    if (!datePattern.test(checkIn) || !datePattern.test(checkOut)
      || Number.isNaN(parsedIn.valueOf()) || Number.isNaN(parsedOut.valueOf())
      || parsedIn.toISOString().slice(0, 10) !== checkIn
      || parsedOut.toISOString().slice(0, 10) !== checkOut
      || checkOut <= checkIn) {
      return NextResponse.json({ error: "Dates must be valid and check-out must follow check-in" }, { status: 400 });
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
      .select("id, check_in, check_out, status, created_at")
      .eq("room_id", roomId)
      .in("status", ["pending", "confirmed", "checked-in"])
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);

    if (error) throw error;

    const pendingExpiry = Date.now() - 30 * 60 * 1000;
    const activeBookings = (bookings || []).filter((booking) => {
      if (booking.status !== "pending") return true;
      return new Date(booking.created_at).getTime() >= pendingExpiry;
    });
    const isAvailable = activeBookings.length === 0;

    return NextResponse.json({ available: isAvailable, roomId, conflicts: activeBookings.length });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
