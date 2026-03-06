import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/bookings - List bookings (with optional filters)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const userId = searchParams.get("userId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const all = searchParams.get("all"); // admin: fetch all

    let query = supabase
      .from("bookings")
      .select("*, rooms(name, slug, type, images, thumbnail, base_price, amenities)", { count: "exact" });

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
      room_id, roomId,
      user_id, userId,
      check_in, checkIn,
      check_out, checkOut,
      guests,
      guest_name, guestName,
      guest_email, guestEmail,
      guest_phone, guestPhone,
      special_requests, specialRequests,
      extras,
      total_amount, totalAmount,
      nights, room_total, extras_total, tax,
    } = body;

    // Support both snake_case and camelCase
    const finalRoomId = room_id || roomId;
    const finalUserId = user_id || userId || null;
    const finalCheckIn = check_in || checkIn;
    const finalCheckOut = check_out || checkOut;
    const finalGuestName = guest_name || guestName;
    const finalGuestEmail = guest_email || guestEmail;
    const finalGuestPhone = guest_phone || guestPhone || null;
    const finalSpecialRequests = special_requests || specialRequests || null;
    const finalTotalAmount = total_amount || totalAmount;

    // Validate required fields
    if (!finalRoomId || !finalCheckIn || !finalCheckOut || !finalGuestName || !finalGuestEmail) {
      return NextResponse.json({ error: "Missing required fields: room_id, check_in, check_out, guest_name, guest_email" }, { status: 400 });
    }

    // Check room availability
    const { data: conflicts } = await supabase
      .from("bookings")
      .select("id")
      .eq("room_id", finalRoomId)
      .neq("status", "cancelled")
      .lt("check_in", finalCheckOut)
      .gt("check_out", finalCheckIn);

    if (conflicts && conflicts.length > 0) {
      return NextResponse.json({ error: "Room is not available for selected dates" }, { status: 409 });
    }

    // Generate unique booking reference
    const bookingRef = `RMG-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999)).padStart(5, "0")}`;

    // Calculate nights if not provided
    const calcNights = nights || Math.ceil(
      (new Date(finalCheckOut) - new Date(finalCheckIn)) / (1000 * 60 * 60 * 24)
    );

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        booking_ref: bookingRef,
        room_id: finalRoomId,
        user_id: finalUserId,
        check_in: finalCheckIn,
        check_out: finalCheckOut,
        guests: guests || 1,
        guest_name: finalGuestName,
        guest_email: finalGuestEmail,
        guest_phone: finalGuestPhone,
        special_requests: finalSpecialRequests,
        extras: extras || [],
        nights: calcNights,
        room_total: room_total || 0,
        extras_total: extras_total || 0,
        tax: tax || 0,
        total_amount: finalTotalAmount,
        status: "confirmed",
        payment_status: "paid",
      })
      .select("*, rooms(name, slug, type, images)")
      .single();

    if (error) throw error;

    return NextResponse.json({ booking: data, booking_ref: bookingRef }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
