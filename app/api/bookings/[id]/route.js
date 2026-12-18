import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

async function loadBooking(id) {
  const { data, error } = await supabaseAdmin
    .from("bookings")
    .select("*, rooms(name, type, images, thumbnail, base_price, amenities)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function GET(request, props) {
  const params = await props.params;
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;
    const booking = await loadBooking(params.id);
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (auth.role !== "admin" && booking.user_id !== auth.user.id) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }
    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Booking read failed:", error.message);
    return NextResponse.json({ error: "Unable to load booking" }, { status: 500 });
  }
}

export async function PATCH(request, props) {
  const params = await props.params;
  try {
    const { auth, response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { status } = await request.json();
    const allowedStatuses = ["pending", "confirmed", "checked-in", "checked-out", "cancelled", "no-show"];
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid booking status" }, { status: 400 });
    }
    const booking = await loadBooking(params.id);
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (status === "cancelled" && ["paid", "partially_refunded"].includes(booking.payment_status)) {
      return NextResponse.json({ error: "Refund the payment before cancelling this booking" }, { status: 409 });
    }

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .update({ status })
      .eq("id", params.id)
      .select()
      .single();
    if (error) throw error;
    return NextResponse.json({ booking: data });
  } catch (error) {
    console.error("Booking status update failed:", error.message);
    return NextResponse.json({ error: "Unable to update booking" }, { status: 500 });
  }
}

export async function DELETE(request, props) {
  const params = await props.params;
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;
    const booking = await loadBooking(params.id);
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (auth.role !== "admin" && booking.user_id !== auth.user.id) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }
    if (["paid", "partially_refunded"].includes(booking.payment_status)) {
      return NextResponse.json({ error: "Refund the payment before cancelling this booking" }, { status: 409 });
    }
    if (booking.status !== "pending") {
      return NextResponse.json({ error: "Only pending bookings can be cancelled here" }, { status: 409 });
    }

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", params.id)
      .eq("status", "pending")
      .select()
      .single();
    if (error) throw error;
    return NextResponse.json({ booking: data, message: "Booking cancelled" });
  } catch (error) {
    console.error("Booking cancellation failed:", error.message);
    return NextResponse.json({ error: "Unable to cancel booking" }, { status: 500 });
  }
}
