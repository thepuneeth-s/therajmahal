"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

function ContinuePaymentContent() {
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
      const response = await fetch("/api/payments/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ booking_ref: bookingRef }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error(data.error || "Unable to resume payment");
      window.location.assign(data.url);
    } catch (requestError) {
      setError(requestError.message);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-marble-50 pt-36 pb-16">
      <div className="royal-container max-w-xl">
        <div className="rounded-2xl bg-white p-8 text-center shadow-xl">
          <h1 className="font-display text-3xl text-crimson-700 mb-4">Resume Your Payment</h1>
          <p className="font-body text-midnight-600 mb-6" role="status">
            {error || (loading ? "Preparing your secure Stripe checkout…" : "Your payment was not completed. You can safely retry using the booking reference.")}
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
