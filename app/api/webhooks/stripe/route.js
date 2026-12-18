import { NextResponse } from "next/server";
import { sendBookingConfirmationEmail } from "@/lib/booking-email";
import { stripe } from "@/lib/stripe";
import { sendBookingConfirmationSms } from "@/lib/twilio";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
  }
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Stripe webhook is not configured" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  let event;
  try {
    if (!signature) throw new Error("Missing Stripe signature");
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    return NextResponse.json({ error: `Webhook verification failed: ${error.message}` }, { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      if (session.payment_status !== "paid") return NextResponse.json({ received: true });

      const bookingRef = session.metadata?.booking_ref || session.client_reference_id;
      if (!bookingRef) throw new Error("Checkout Session has no booking reference");
      const { data: booking, error: bookingError } = await supabaseAdmin
        .from("bookings")
        .select("id, booking_ref, total_amount, payment_status, status, sms_opt_in, sms_status, sms_attempts, email_status, email_attempts, guest_phone, guest_name, guest_email, check_in, check_out, rooms(name)")
        .eq("booking_ref", bookingRef)
        .maybeSingle();
      if (bookingError) throw bookingError;
      if (!booking) throw new Error(`Booking ${bookingRef} was not found`);
      if (session.currency !== "inr" || session.amount_total !== Math.round(Number(booking.total_amount) * 100)) {
        throw new Error(`Stripe amount/currency did not match booking ${bookingRef}`);
      }

      let confirmed = ["paid", "partially_refunded"].includes(booking.payment_status) && booking.status === "confirmed";
      if (!confirmed) {
        const paymentIntentId = typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id;
        const { data: updated, error } = await supabaseAdmin
          .from("bookings")
          .update({
            status: "confirmed",
            payment_status: "paid",
            payment_intent_id: paymentIntentId || null,
            stripe_checkout_session_id: session.id,
          })
          .eq("id", booking.id)
          .eq("status", "pending")
          .eq("payment_status", "pending")
          .select("id")
          .maybeSingle();
        if (error) throw error;
        if (!updated) {
          const { data: current, error: currentError } = await supabaseAdmin
            .from("bookings")
            .select("payment_status, status")
            .eq("id", booking.id)
            .single();
          if (currentError) throw currentError;
          if (!["paid", "partially_refunded"].includes(current.payment_status) || current.status !== "confirmed") {
            throw new Error(`Booking ${bookingRef} could not be confirmed`);
          }
        }
        confirmed = true;
      }
      if (confirmed) {
        await sendConfirmationEmail(booking);
        if (booking.sms_opt_in) await sendConfirmationSms(booking);
      }
    } else if (event.type === "checkout.session.expired") {
      const session = event.data.object;
      const bookingRef = session.metadata?.booking_ref || session.client_reference_id;
      if (bookingRef) {
        const { error } = await supabaseAdmin
          .from("bookings")
          .update({ status: "cancelled" })
          .eq("booking_ref", bookingRef)
          .eq("status", "pending")
          .eq("payment_status", "pending");
        if (error) throw error;
      }
    } else if (event.type === "charge.refunded") {
      const charge = event.data.object;
      const paymentIntentId = typeof charge.payment_intent === "string"
        ? charge.payment_intent
        : charge.payment_intent?.id;
      if (paymentIntentId && Number.isFinite(charge.amount) && charge.amount > 0) {
        const isFullyRefunded = charge.amount_refunded >= charge.amount;
        const { error } = await supabaseAdmin
          .from("bookings")
          .update({
            refund_amount: Math.round(charge.amount_refunded) / 100,
            payment_status: isFullyRefunded ? "refunded" : "partially_refunded",
            ...(isFullyRefunded ? { status: "cancelled" } : {}),
          })
          .eq("payment_intent_id", paymentIntentId);
        if (error) throw error;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook processing failed:", error.message);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}

async function sendConfirmationEmail(booking) {
  const { data: claimed, error: claimError } = await supabaseAdmin.rpc(
    "claim_booking_confirmation_email",
    { booking_id_input: booking.id }
  );
  if (claimError) throw claimError;
  if (!claimed) return;

  try {
    await sendBookingConfirmationEmail(booking);
    const { error } = await supabaseAdmin
      .from("bookings")
      .update({ email_status: "sent", email_updated_at: new Date().toISOString() })
      .eq("id", booking.id);
    if (error) throw error;
  } catch (error) {
    const { error: saveError } = await supabaseAdmin
      .from("bookings")
      .update({ email_status: "failed", email_updated_at: new Date().toISOString() })
      .eq("id", booking.id);
    if (saveError) console.error("Unable to persist email delivery failure:", saveError.message);
    console.error("Booking confirmation email failed:", error.message);
  }
}

async function sendConfirmationSms(booking) {
  const { data: claimed, error: claimError } = await supabaseAdmin.rpc(
    "claim_booking_confirmation_sms",
    { booking_id_input: booking.id }
  );
  if (claimError) throw claimError;
  if (!claimed) return;

  try {
    await sendBookingConfirmationSms({
      to: booking.guest_phone,
      bookingRef: booking.booking_ref,
      roomName: booking.rooms?.name || "your room",
      checkIn: booking.check_in,
    });
    const { error } = await supabaseAdmin
      .from("bookings")
      .update({ sms_status: "sent", sms_updated_at: new Date().toISOString() })
      .eq("id", booking.id);
    if (error) throw error;
  } catch (error) {
    const { error: saveError } = await supabaseAdmin
      .from("bookings")
      .update({ sms_status: "failed", sms_updated_at: new Date().toISOString() })
      .eq("id", booking.id);
    if (saveError) console.error("Unable to persist SMS delivery failure:", saveError.message);
    console.error("Booking confirmation SMS failed:", error.message);
  }
}
