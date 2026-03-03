import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/bookings - List bookings (with auth)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const userId = searchParams.get("userId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    let query = supabase
      .from("bookings")
      .select("*, rooms(name, type, images)", { count: "exact" });

    if (status && status !== "all") query = query.eq("status", status);
    if (userId) query = query.eq("user_id", userId);

    const { data, error, count } = await query
      .order("created_at", { ascending: false })
      .range((page - 1) * limit, page * limit - 1);

    if (error) throw error;

    return NextResponse.json({
      bookings: data,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/bookings - Create a new booking
export async function POST(request) {
  try {
    const body = await request.json();

    const {
      roomId,
      userId,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests,
      extras,
      totalAmount,
    } = body;

    // Validate required fields
    if (!roomId || !checkIn || !checkOut || !guestName || !guestEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check room availability
    const { data: conflicts } = await supabase
      .from("bookings")
      .select("id")
      .eq("room_id", roomId)
      .neq("status", "cancelled")
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);

    if (conflicts && conflicts.length > 0) {
      return NextResponse.json({ error: "Room is not available for selected dates" }, { status: 409 });
    }

    // Generate booking reference
    const bookingRef = `BK-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`;

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        booking_ref: bookingRef,
        room_id: roomId,
        user_id: userId || null,
        check_in: checkIn,
        check_out: checkOut,
        guests: guests || 1,
        guest_name: guestName,
        guest_email: guestEmail,
        guest_phone: guestPhone || null,
        special_requests: specialRequests || null,
        extras: extras || [],
        total_amount: totalAmount,
        status: "pending",
        payment_status: "pending",
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ booking: data, bookingRef }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
