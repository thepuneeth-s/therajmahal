import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    if (!stripe) return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
    const sessionId = new URL(request.url).searchParams.get("session_id");
    if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
      return NextResponse.json({ error: "A valid checkout session is required" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const bookingRef = session.metadata?.booking_ref || session.client_reference_id;
    if (!bookingRef) return NextResponse.json({ error: "Booking reference is missing" }, { status: 404 });

    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("booking_ref, payment_status, status, total_amount")
      .eq("booking_ref", bookingRef)
      .maybeSingle();
    if (error) throw error;
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (session.currency !== "inr" || session.amount_total !== Math.round(Number(booking.total_amount) * 100)) {
      return NextResponse.json({ error: "Payment details do not match this booking" }, { status: 409 });
    }

    return NextResponse.json({
      bookingRef: booking.booking_ref,
      paymentReceived: session.payment_status === "paid",
      confirmed: ["paid", "partially_refunded"].includes(booking.payment_status) && booking.status === "confirmed",
    });
  } catch (error) {
    console.error("Checkout confirmation lookup failed:", error.message);
    return NextResponse.json({ error: "Unable to verify payment" }, { status: 500 });
  }
}
