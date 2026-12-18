"use client";

export function launchRazorpayCheckout({ keyId, order, booking, onPayment, onDismiss, onFailure }) {
  if (typeof window.Razorpay !== "function") {
    throw new Error("Razorpay Checkout is still loading. Please try again.");
  }

  const checkout = new window.Razorpay({
    key: keyId,
    order_id: order.id,
    amount: order.amount,
    currency: order.currency,
    name: "The Rajmahal Grand",
    description: `Room booking — ${booking.roomName}`,
    prefill: {
      name: booking.guestName,
      email: booking.guestEmail,
    },
    notes: { booking_ref: booking.reference },
    theme: { color: "#8B0000" },
    handler: onPayment,
    modal: { ondismiss: onDismiss },
  });
  checkout.on("payment.failed", onFailure);
  checkout.open();
}
