import { NextResponse } from "next/server";
import { confirmCapturedRazorpayPayment } from "@/lib/payment-confirmation";
import { getRazorpayClient, verifyRazorpayWebhookSignature } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  const body = await request.text();
  const signature = request.headers.get("x-razorpay-signature");
  try {
    if (!signature || !verifyRazorpayWebhookSignature(body, signature)) {
      return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
    }
  } catch (error) {
    console.error("Razorpay webhook configuration error:", error.message);
    return NextResponse.json({ error: "Razorpay webhook is not configured" }, { status: 503 });
  }

  let event;
  try {
    event = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid webhook payload" }, { status: 400 });
  }

  try {
    if (event.event === "payment.captured") {
      const payment = event.payload?.payment?.entity;
      if (!payment?.order_id || !payment.id || payment.status !== "captured") {
        throw new Error("Captured payment webhook is missing required payment details");
      }
      await confirmCapturedRazorpayPayment({
        orderId: payment.order_id,
        paymentId: payment.id,
        amount: payment.amount,
        currency: payment.currency,
      });
    } else if (event.event === "payment.failed") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        const { error } = await supabaseAdmin
          .from("bookings")
          .update({ payment_status: "failed" })
          .eq("razorpay_order_id", payment.order_id)
          .eq("status", "pending")
          .eq("payment_status", "pending");
        if (error) throw error;
      }
    } else if (event.event === "refund.processed") {
      const refund = event.payload?.refund?.entity;
      if (!refund?.payment_id) throw new Error("Processed refund webhook has no payment ID");
      const { client: razorpay } = getRazorpayClient();
      const payment = await razorpay.payments.fetch(refund.payment_id);
      const { data: booking, error: bookingError } = await supabaseAdmin
        .from("bookings")
        .select("id, total_amount")
        .eq("razorpay_payment_id", refund.payment_id)
        .maybeSingle();
      if (bookingError) throw bookingError;
      if (!booking) throw new Error("Booking for refunded Razorpay payment was not found");
      if (payment.currency !== "INR" || payment.amount !== Math.round(Number(booking.total_amount) * 100)) {
        throw new Error("Razorpay refund amount/currency did not match booking");
      }

      const refundAmount = Number(payment.amount_refunded);
      if (!Number.isSafeInteger(refundAmount) || refundAmount < 0 || refundAmount > payment.amount) {
        throw new Error("Razorpay returned an invalid cumulative refund amount");
      }
      const isFullyRefunded = refundAmount >= payment.amount;
      const { error } = await supabaseAdmin
        .from("bookings")
        .update({
          refund_amount: refundAmount / 100,
          payment_status: isFullyRefunded ? "refunded" : "partially_refunded",
          ...(isFullyRefunded ? { status: "cancelled" } : {}),
        })
        .eq("id", booking.id);
      if (error) throw error;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook processing failed:", error.message);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
