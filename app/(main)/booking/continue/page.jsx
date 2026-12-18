"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/Button";
import { launchRazorpayCheckout } from "@/lib/razorpay-checkout";

function ContinuePaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingRef = searchParams.get("ref");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function continuePayment() {
    if (!bookingRef) {
      setError("The booking reference is missing.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ booking_ref: bookingRef }),
      });
      const data = await response.json();
      if (response.ok && data.alreadyPaid) {
        router.push(`/booking/success?booking_ref=${encodeURIComponent(data.booking.reference)}`);
        return;
      }
      if (!response.ok || !data.order?.id) throw new Error(data.error || "Unable to resume payment");
      launchRazorpayCheckout({
        ...data,
        onPayment: async (payment) => {
          setLoading(true);
          try {
            const verification = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payment),
            });
            const result = await verification.json();
            if (!verification.ok) throw new Error(result.error || "Payment verification failed");
            router.push(`/booking/success?booking_ref=${encodeURIComponent(result.bookingRef)}`);
          } catch (verificationError) {
            setError(verificationError.message);
            setLoading(false);
          }
        },
        onDismiss: () => setLoading(false),
        onFailure: (failure) => {
          setError(failure.error?.description || "Payment was not completed. You can retry securely.");
          setLoading(false);
        },
      });
    } catch (requestError) {
      setError(requestError.message);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-marble-50 pt-36 pb-16">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="royal-container max-w-xl">
        <div className="rounded-2xl bg-white p-8 text-center shadow-xl">
          <h1 className="font-display text-3xl text-crimson-700 mb-4">Resume Your Payment</h1>
          <p className="font-body text-midnight-600 mb-6" role="status">
            {error || (loading ? "Preparing secure Razorpay Checkout…" : "Your payment was not completed. You can safely retry using the booking reference.")}
          </p>
          {(
            <div className="flex justify-center gap-3">
              <Button onClick={continuePayment} disabled={loading}>{loading ? "Preparing…" : error ? "Try again" : "Continue payment"}</Button>
              <Link href="/rooms"><Button variant="outline">Back to rooms</Button></Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContinuePaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-marble-50 pt-36 text-center">Preparing secure payment…</div>}>
      <ContinuePaymentContent />
    </Suspense>
  );
}
