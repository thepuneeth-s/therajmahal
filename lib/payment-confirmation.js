import { sendBookingConfirmationEmail } from "@/lib/booking-email";
import { sendBookingConfirmationSms } from "@/lib/twilio";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function confirmCapturedRazorpayPayment({ orderId, paymentId, amount, currency }) {
  const { data: booking, error: bookingError } = await supabaseAdmin
    .from("bookings")
    .select("id, booking_ref, total_amount, payment_status, status, sms_opt_in, guest_phone, guest_name, guest_email, check_in, check_out, razorpay_order_id, rooms(name)")
    .eq("razorpay_order_id", orderId)
    .maybeSingle();
  if (bookingError) throw bookingError;
  if (!booking) throw new Error("Booking for Razorpay order was not found");

  const expectedAmount = Math.round(Number(booking.total_amount) * 100);
  if (!Number.isSafeInteger(expectedAmount) || amount !== expectedAmount || currency !== "INR") {
    throw new Error(`Razorpay amount/currency did not match booking ${booking.booking_ref}`);
  }

  const { data: updated, error: updateError } = await supabaseAdmin
    .from("bookings")
    .update({
      status: "confirmed",
      payment_status: "paid",
      razorpay_payment_id: paymentId,
    })
    .eq("id", booking.id)
    .eq("status", "pending")
    .in("payment_status", ["pending", "failed"])
    .select("id")
    .maybeSingle();
  if (updateError) throw updateError;

  if (!updated && !(["paid", "partially_refunded"].includes(booking.payment_status) && booking.status === "confirmed")) {
    const { data: current, error: currentError } = await supabaseAdmin
      .from("bookings")
      .select("payment_status, status, razorpay_payment_id")
      .eq("id", booking.id)
      .single();
    if (currentError) throw currentError;
    if (!["paid", "partially_refunded"].includes(current.payment_status)
      || current.status !== "confirmed"
      || current.razorpay_payment_id !== paymentId) {
      throw new Error(`Booking ${booking.booking_ref} could not be confirmed`);
    }
  }

  await sendConfirmationEmail(booking);
  if (booking.sms_opt_in) await sendConfirmationSms(booking);
  return { bookingRef: booking.booking_ref, confirmed: true };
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
