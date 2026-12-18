import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  try {
    if (!stripe) {
      return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
    }

    const { booking_ref: bookingRef } = await request.json();
    if (typeof bookingRef !== "string" || !/^RMG-\d{4}-[A-F0-9]{24}$/.test(bookingRef)) {
      return NextResponse.json({ error: "A valid booking reference is required" }, { status: 400 });
    }

    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("id, booking_ref, guest_name, guest_email, room_id, check_in, check_out, nights, total_amount, status, payment_status, stripe_checkout_session_id, rooms(name)")
      .eq("booking_ref", bookingRef)
      .maybeSingle();
    if (error) throw error;
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (booking.status !== "pending" || booking.payment_status !== "pending") {
      return NextResponse.json({ error: "This booking is not awaiting payment" }, { status: 409 });
    }

    let previousSessionId = null;
    if (booking.stripe_checkout_session_id) {
      const previousSession = await stripe.checkout.sessions.retrieve(booking.stripe_checkout_session_id);
      if (previousSession.status === "open" && previousSession.url) {
        return NextResponse.json({ url: previousSession.url });
      }
      previousSessionId = previousSession.id;
    }

    const amount = Math.round(Number(booking.total_amount) * 100);
    if (!Number.isSafeInteger(amount) || amount < 100) {
      return NextResponse.json({ error: "Booking total is invalid" }, { status: 400 });
    }
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (!appUrl || !/^https?:\/\//.test(appUrl)) {
      return NextResponse.json({ error: "NEXT_PUBLIC_APP_URL is not configured" }, { status: 503 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: booking.guest_email,
      client_reference_id: booking.booking_ref,
      metadata: { booking_ref: booking.booking_ref },
      payment_intent_data: { metadata: { booking_ref: booking.booking_ref } },
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "inr",
          unit_amount: amount,
          product_data: {
            name: `The Rajmahal Grand — ${booking.rooms?.name || "Room booking"}`,
            description: `${booking.nights} night(s), ${booking.check_in} to ${booking.check_out}`,
          },
        },
      }],
      success_url: `${appUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/booking/continue?ref=${encodeURIComponent(booking.booking_ref)}`,
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    }, { idempotencyKey: `booking-checkout-${booking.id}-${previousSessionId || "initial"}` });

    if (!session.url) throw new Error("Stripe did not return a checkout URL");

    const { error: saveError } = await supabaseAdmin
      .from("bookings")
      .update({ stripe_checkout_session_id: session.id })
      .eq("id", booking.id)
      .eq("status", "pending")
      .eq("payment_status", "pending");
    if (saveError) throw saveError;

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session creation failed:", error.message);
    return NextResponse.json({ error: "Unable to start secure payment" }, { status: 500 });
  }
}
