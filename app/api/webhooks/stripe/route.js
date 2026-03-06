import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 });
  }

  switch (event.type) {
    case "payment_intent.succeeded": {
      const paymentIntent = event.data.object;
      const bookingRef = paymentIntent.metadata.booking_ref;

      if (bookingRef) {
        await supabaseAdmin
          .from("bookings")
          .update({
            status: "confirmed",
            payment_status: "paid",
            payment_intent_id: paymentIntent.id,
          })
          .eq("booking_ref", bookingRef);
      }
      break;
    }

    case "payment_intent.payment_failed": {
      const paymentIntent = event.data.object;
      const bookingRef = paymentIntent.metadata.booking_ref;

      if (bookingRef) {
        await supabaseAdmin
          .from("bookings")
          .update({ payment_status: "failed" })
          .eq("booking_ref", bookingRef);
      }
      break;
    }

    case "charge.refunded": {
      const charge = event.data.object;
      const paymentIntentId = charge.payment_intent;

      await supabaseAdmin
        .from("bookings")
        .update({ payment_status: "refunded", status: "cancelled" })
        .eq("payment_intent_id", paymentIntentId);
      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}
