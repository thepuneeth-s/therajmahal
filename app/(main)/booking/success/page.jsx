import Link from "next/link";
import { CheckCircle, Download, Calendar, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function BookingSuccessPage() {
  return (
    <div className="pt-28 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl border border-marble-200 p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-peacock-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-peacock-500" />
          </div>

          <h1 className="font-display text-3xl text-crimson-700 mb-2">
            Booking Confirmed!
          </h1>
          <p className="font-script text-2xl text-gold-500 mb-6">
            Welcome to The Royal Family
          </p>

          {/* Booking Reference */}
          <div className="bg-marble-50 rounded-xl p-6 mb-8 border border-marble-200">
            <p className="text-midnight-500 text-sm font-body mb-2">Your Booking Reference</p>
            <p className="font-display text-2xl text-crimson-700 tracking-[0.2em]">
              RMG-XKJH7M92
            </p>
          </div>

          {/* Booking Details */}
          <div className="text-left space-y-4 mb-8">
            <div className="flex justify-between py-3 border-b border-marble-200">
              <span className="text-midnight-500 font-body">Room</span>
              <span className="font-heading font-semibold text-midnight-950">👑 Maharaja Suite</span>
            </div>
            <div className="flex justify-between py-3 border-b border-marble-200">
              <span className="text-midnight-500 font-body">Check-in</span>
              <span className="font-heading font-semibold text-midnight-950">15 March 2026</span>
            </div>
            <div className="flex justify-between py-3 border-b border-marble-200">
              <span className="text-midnight-500 font-body">Check-out</span>
              <span className="font-heading font-semibold text-midnight-950">18 March 2026</span>
            </div>
            <div className="flex justify-between py-3 border-b border-marble-200">
              <span className="text-midnight-500 font-body">Guests</span>
              <span className="font-heading font-semibold text-midnight-950">2 Adults</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-midnight-500 font-body">Total Paid</span>
              <span className="font-heading font-bold text-xl text-crimson-700">₹2,25,000</span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button variant="default" size="lg" className="w-full">
              <Download className="w-5 h-5 mr-2" />
              Download Invoice (PDF)
            </Button>
            <Link href="/dashboard/bookings" className="block">
              <Button variant="outline" size="lg" className="w-full">
                <Calendar className="w-5 h-5 mr-2" />
                View My Bookings
              </Button>
            </Link>
          </div>

          {/* Help */}
          <div className="mt-8 pt-6 border-t border-marble-200">
            <p className="text-midnight-500 font-body text-sm mb-3">
              A confirmation email has been sent to your inbox.
            </p>
            <div className="flex justify-center gap-6 text-sm text-midnight-400">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" /> +91 98765 43210
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3" /> reservations@rajmahalgrand.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
