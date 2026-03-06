import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/reviews - List reviews
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const roomId = searchParams.get("roomId");
    const limit = parseInt(searchParams.get("limit") || "20");

    let query = supabase.from("reviews").select("*, profiles(full_name), rooms(name)");

    if (status && status !== "all") query = query.eq("status", status);
    if (roomId) query = query.eq("room_id", roomId);

    const { data, error } = await query.order("created_at", { ascending: false }).limit(limit);

    if (error) throw error;

    return NextResponse.json({ reviews: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/reviews - Submit a review
export async function POST(request) {
  try {
    const { userId, roomId, bookingId, rating, title, text } = await request.json();

    if (!rating || !text) {
      return NextResponse.json({ error: "Rating and review text are required" }, { status: 400 });
    }


    const { data, error } = await supabase
      .from("reviews")
      .insert({
        user_id: userId,
        room_id: roomId,
        booking_id: bookingId,
        rating,
        title: title || null,
        text,
        status: "pending",
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ review: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
