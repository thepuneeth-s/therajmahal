import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";
import { authorizeRequest, getAuthContext } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/reviews - List reviews
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const roomId = searchParams.get("roomId");
    const limit = Math.min(50, Math.max(1, Number.parseInt(searchParams.get("limit") || "20", 10)));
    const auth = await getAuthContext(request);
    const wantsPrivate = status && status !== "approved";
    if (wantsPrivate && auth?.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: auth ? 403 : 401 });
    }

    let query = supabase.from("reviews").select("*, profiles(full_name), rooms(name)");

    if (auth?.role !== "admin") query = query.eq("status", "approved");
    else if (status && status !== "all") query = query.eq("status", status);
    if (roomId) query = query.eq("room_id", roomId);

    const { data, error } = await query.order("created_at", { ascending: false }).limit(limit);

    if (error) throw error;

    return NextResponse.json({ reviews: data || [] });
  } catch (error) {
    console.error("Review list failed:", error.message);
    return NextResponse.json({ error: "Unable to load reviews" }, { status: 500 });
  }
}

// POST /api/reviews - Submit a review
export async function POST(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;
    const { roomId, bookingId, rating, title, text } = await request.json();

    if (!roomId || !bookingId || !Number.isInteger(rating) || rating < 1 || rating > 5
      || typeof text !== "string" || !text.trim() || text.length > 5000
      || (title != null && (typeof title !== "string" || title.length > 160))) {
      return NextResponse.json({ error: "Rating and review text are required" }, { status: 400 });
    }

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select("id, room_id, user_id, status")
      .eq("id", bookingId)
      .eq("user_id", auth.user.id)
      .single();
    if (bookingError || !booking || booking.room_id !== roomId || booking.status !== "checked-out") {
      return NextResponse.json({ error: "A completed stay is required to review this room" }, { status: 403 });
    }

    const { data: existing, error: existingError } = await supabase
      .from("reviews")
      .select("id")
      .eq("booking_id", bookingId)
      .maybeSingle();
    if (existingError) throw existingError;
    if (existing) return NextResponse.json({ error: "This booking already has a review" }, { status: 409 });

    const { data, error } = await supabase
      .from("reviews")
      .insert({
        user_id: auth.user.id,
        room_id: roomId,
        booking_id: bookingId,
        rating,
        title: title || null,
        comment: text.trim(),
        status: "pending",
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ review: data }, { status: 201 });
  } catch (error) {
    console.error("Review submission failed:", error.message);
    return NextResponse.json({ error: "Unable to submit review" }, { status: 500 });
  }
}
