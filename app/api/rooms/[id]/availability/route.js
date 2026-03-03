import { NextResponse } from "next/server";
import { supabase } from "../../../../lib/supabase";

// GET /api/rooms/[id]/availability
export async function GET(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    if (!checkIn || !checkOut) {
      return NextResponse.json({ error: "checkIn and checkOut dates are required" }, { status: 400 });
    }


    // Check for overlapping bookings
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("id")
      .eq("room_id", params.id)
      .neq("status", "cancelled")
      .or(`and(check_in.lt.${checkOut},check_out.gt.${checkIn})`);

    if (error) throw error;

    const isAvailable = bookings.length === 0;

    return NextResponse.json({ available: isAvailable, roomId: params.id });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
