"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Clock3, Calendar, Phone, Mail, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const bookingRef = searchParams.get("booking_ref");
  const [state, setState] = useState({ loading: true, error: "", paymentReceived: false, confirmed: false, bookingRef: "", roomName: "" });

  useEffect(() => {
    let active = true;
    let attempts = 0;
    let timer;

    async function verifyPayment() {
      if (!bookingRef) {
        setState({ loading: false, error: "No booking reference was provided.", paymentReceived: false, confirmed: false, bookingRef: "", roomName: "" });
        return;
      }

      try {
        const response = await fetch(`/api/payments/verify?booking_ref=${encodeURIComponent(bookingRef)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to verify payment");
        if (!active) return;
        setState({ loading: false, error: "", ...data });
        if (!data.confirmed && attempts < 10) {
          attempts += 1;
          timer = setTimeout(verifyPayment, 2000);
        }
      } catch (error) {
        if (active) setState({ loading: false, error: error.message, paymentReceived: false, confirmed: false, bookingRef: "", roomName: "" });
      }
    }

    verifyPayment();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [bookingRef]);

  const heading = state.confirmed
    ? "Booking Confirmed!"
    : state.paymentReceived
      ? "Payment Received"
      : state.loading
        ? "Verifying Your Payment"
        : "Booking Not Confirmed";
  const StatusIcon = state.confirmed ? CheckCircle : state.error ? XCircle : Clock3;

  return (
    <div className="pt-28 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl border border-marble-200 p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-peacock-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <StatusIcon className="w-10 h-10 text-peacock-500" />
          </div>
          <h1 className="font-display text-3xl text-crimson-700 mb-2">{heading}</h1>
          <p className="font-script text-2xl text-gold-500 mb-6">The Rajmahal Grand</p>

          {state.bookingRef && (
            <div className="mb-8 space-y-3 rounded-xl border border-marble-200 bg-marble-50 p-6">
              <div>
                <p className="mb-2 font-body text-sm text-midnight-500">Your Booking Reference</p>
                <p className="break-all font-display text-xl text-crimson-700 tracking-[0.12em] sm:text-2xl">{state.bookingRef}</p>
              </div>
              {state.roomName && (
                <div className="border-t border-marble-200 pt-3">
                  <p className="font-body text-sm text-midnight-500">Assigned room</p>
                  <p className="font-heading font-semibold text-midnight-900">{state.roomName}</p>
                </div>
              )}
            </div>
          )}

          <p className="text-midnight-600 font-body mb-8" role="status">
            {state.error || (state.confirmed
              ? "Your payment is confirmed and the reservation is secured. A confirmation email will follow if email delivery is configured."
              : state.paymentReceived
                ? "Razorpay received your payment. We are waiting for the booking confirmation to finish."
                : state.loading
                  ? "Please wait while we check the payment with Razorpay."
                  : "We could not confirm a completed payment. Please contact reservations before trying again.")}
          </p>

          <div className="space-y-3">
            {state.confirmed && (
              <Link href="/dashboard/bookings" className="block">
                <Button variant="outline" size="lg" className="w-full">
                  <Calendar className="w-5 h-5 mr-2" />
                  View My Bookings
                </Button>
              </Link>
            )}
            <Link href="/rooms" className="block">
              <Button variant="default" size="lg" className="w-full">Explore Rooms</Button>
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-marble-200">
            <div className="flex justify-center gap-6 text-sm text-midnight-400">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +91 98765 43210</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> reservations@rajmahalgrand.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-marble-50 pt-36 text-center">Verifying payment…</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}
