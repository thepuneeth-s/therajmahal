import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

// POST /api/payments/create-intent
export async function POST(request) {
  try {
    if (!stripe) {
      return NextResponse.json({ error: "Payment processing is not configured" }, { status: 503 });
    }

    const { amount, currency = "inr", bookingRef, customerEmail } = await request.json();

    if (!amount || !bookingRef) {
      return NextResponse.json({ error: "Amount and booking reference are required" }, { status: 400 });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to paise
      currency,
      metadata: {
        booking_ref: bookingRef,
      },
      receipt_email: customerEmail || undefined,
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
