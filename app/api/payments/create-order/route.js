import { NextResponse } from "next/server";
import { getRazorpayClient } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  try {
    let razorpay;
    let keyId;
    try {
      ({ client: razorpay, keyId } = getRazorpayClient());
    } catch {
      return NextResponse.json({ error: "Razorpay is not configured" }, { status: 503 });
    }

    const { booking_ref: bookingRef } = await request.json();
    if (typeof bookingRef !== "string" || !/^RMG-\d{4}-[A-F0-9]{24}$/.test(bookingRef)) {
      return NextResponse.json({ error: "A valid booking reference is required" }, { status: 400 });
    }

    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("id, booking_ref, guest_name, guest_email, total_amount, status, payment_status, razorpay_order_id, rooms(name)")
      .eq("booking_ref", bookingRef)
      .maybeSingle();
    if (error) throw error;
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (booking.status !== "pending" || !["pending", "failed"].includes(booking.payment_status)) {
      return NextResponse.json({ error: "This booking is not awaiting payment" }, { status: 409 });
    }

    const amount = Math.round(Number(booking.total_amount) * 100);
    if (!Number.isSafeInteger(amount) || amount < 100) {
      return NextResponse.json({ error: "Booking total is invalid" }, { status: 400 });
    }

    let order = null;
    if (booking.razorpay_order_id) {
      const previousOrder = await razorpay.orders.fetch(booking.razorpay_order_id);
      if (previousOrder.status === "paid") {
        return NextResponse.json({ alreadyPaid: true, booking: { reference: booking.booking_ref } });
      }
      if (previousOrder.amount === amount && previousOrder.currency === "INR" && previousOrder.status !== "failed") {
        order = previousOrder;
      }
    }

    if (!order) {
      order = await razorpay.orders.create({
        amount,
        currency: "INR",
        receipt: booking.booking_ref,
        notes: { booking_ref: booking.booking_ref },
      });

      let saveOrderQuery = supabaseAdmin
        .from("bookings")
        .update({ razorpay_order_id: order.id, payment_status: "pending" })
        .eq("id", booking.id)
        .eq("status", "pending")
        .in("payment_status", ["pending", "failed"]);
      saveOrderQuery = booking.razorpay_order_id
        ? saveOrderQuery.eq("razorpay_order_id", booking.razorpay_order_id)
        : saveOrderQuery.is("razorpay_order_id", null);
      const { data: updated, error: updateError } = await saveOrderQuery.select("id").maybeSingle();
      if (updateError) throw updateError;
      if (!updated) {
        const { data: current, error: currentError } = await supabaseAdmin
          .from("bookings")
          .select("razorpay_order_id, status, payment_status")
          .eq("id", booking.id)
          .single();
        if (currentError) throw currentError;
        if (current.status !== "pending" || !["pending", "failed"].includes(current.payment_status)) {
          return NextResponse.json({ error: "This booking is no longer awaiting payment" }, { status: 409 });
        }
        if (!current.razorpay_order_id) throw new Error("Unable to save the Razorpay order");
        order = await razorpay.orders.fetch(current.razorpay_order_id);
      }
    }

    return NextResponse.json({
      keyId,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      booking: {
        reference: booking.booking_ref,
        guestName: booking.guest_name,
        guestEmail: booking.guest_email,
        roomName: booking.rooms?.name || "Room booking",
      },
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error.message);
    return NextResponse.json({ error: "Unable to start secure payment" }, { status: 500 });
  }
}
