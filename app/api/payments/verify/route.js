import { NextResponse } from "next/server";
import { confirmCapturedRazorpayPayment } from "@/lib/payment-confirmation";
import { getRazorpayClient, verifyRazorpayPaymentSignature } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const bookingRef = new URL(request.url).searchParams.get("booking_ref");
  if (!bookingRef || !/^RMG-\d{4}-[A-F0-9]{24}$/.test(bookingRef)) {
    return NextResponse.json({ error: "A valid booking reference is required" }, { status: 400 });
  }

  try {
    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("booking_ref, payment_status, status, rooms(name)")
      .eq("booking_ref", bookingRef)
      .maybeSingle();
    if (error) throw error;
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

    return NextResponse.json({
      bookingRef: booking.booking_ref,
      roomName: booking.rooms?.name || "",
      paymentReceived: ["paid", "partially_refunded", "refunded"].includes(booking.payment_status),
      confirmed: ["paid", "partially_refunded"].includes(booking.payment_status) && booking.status === "confirmed",
    });
  } catch (error) {
    console.error("Razorpay payment lookup failed:", error.message);
    return NextResponse.json({ error: "Unable to verify payment" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const orderId = body?.razorpay_order_id;
    const paymentId = body?.razorpay_payment_id;
    const signature = body?.razorpay_signature;
    if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
      return NextResponse.json({ error: "Razorpay payment verification details are required" }, { status: 400 });
    }
    if (!verifyRazorpayPaymentSignature(orderId, paymentId, signature)) {
      return NextResponse.json({ error: "Payment signature verification failed" }, { status: 400 });
    }

    const { client: razorpay } = getRazorpayClient();
    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.order_id !== orderId || payment.status !== "captured") {
      return NextResponse.json({ error: "Payment has not been captured for this order" }, { status: 409 });
    }

    const result = await confirmCapturedRazorpayPayment({
      orderId,
      paymentId,
      amount: payment.amount,
      currency: payment.currency,
    });
    return NextResponse.json({ ...result, paymentReceived: true });
  } catch (error) {
    console.error("Razorpay payment verification failed:", error.message);
    return NextResponse.json({ error: "Unable to verify payment" }, { status: 500 });
  }
}
