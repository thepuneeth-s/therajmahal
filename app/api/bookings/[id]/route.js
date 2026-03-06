import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/bookings/[id]
export async function GET(request, { params }) {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, rooms(name, type, images, base_price, amenities)")
      .eq("id", params.id)
      .single();

    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

    return NextResponse.json({ booking: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH /api/bookings/[id] - Update booking status
export async function PATCH(request, { params }) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from("bookings")
      .update(body)
      .eq("id", params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ booking: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/bookings/[id] - Cancel booking
export async function DELETE(request, { params }) {
  try {

    const { data, error } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ booking: data, message: "Booking cancelled" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
