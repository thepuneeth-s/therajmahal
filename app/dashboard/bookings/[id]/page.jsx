"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  Printer,
  Users,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EXTRAS } from "@/lib/constants";

const STATUS_COPY = {
  pending: "Your reservation is awaiting confirmation.",
  confirmed: "Your reservation is confirmed.",
  "checked-in": "You are checked in. Enjoy your stay.",
  "checked-out": "This stay is complete. Thank you for choosing us.",
  cancelled: "This reservation has been cancelled.",
  "no-show": "This reservation was marked as a no-show.",
};

const PAYMENT_LABELS = {
  pending: "Payment pending",
  paid: "Paid",
  partially_refunded: "Partially refunded",
  refunded: "Refunded",
  failed: "Payment failed",
};

function formatDate(value) {
  if (typeof value !== "string" || !value) return "Not provided";
  const date = new Date(value.includes("T") ? value : `${value}T00:00:00`);
  if (Number.isNaN(date.valueOf())) return "Not provided";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

export default function BookingDetailPage() {
  const params = useParams();
  const bookingId = Array.isArray(params.id) ? params.id[0] : params.id;
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!bookingId) {
      setError("A booking reference is required.");
      setLoading(false);
      return;
    }

    let active = true;

    async function loadBooking() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/bookings/${encodeURIComponent(bookingId)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load this booking");
        if (active) setBooking(data.booking);
      } catch (loadError) {
        if (active) setError(loadError.message || "Unable to load this booking");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBooking();
    return () => { active = false; };
  }, [bookingId]);

  if (loading) {
    return (
      <Card className="border-gold-200/50">
        <CardContent className="p-12 text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-gold-200 border-t-gold-600" />
          <p className="font-body text-marble-500">Loading booking details...</p>
        </CardContent>
      </Card>
    );
  }

  if (error || !booking) {
    return (
      <Card className="border-gold-200/50">
        <CardContent className="p-10 text-center">
          <XCircle className="mx-auto mb-3 h-10 w-10 text-crimson-600" />
          <h1 className="mb-2 font-display text-2xl text-midnight-900">Booking details unavailable</h1>
          <p role="alert" className="mb-5 font-body text-sm text-marble-500">
            {error || "We could not find this booking."}
          </p>
          <Link href="/dashboard/bookings">
            <Button variant="gold"><ArrowLeft className="mr-2 h-4 w-4" />Back to My Bookings</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const extras = (booking.extras || []).map((extraId) =>
    EXTRAS.find((extra) => extra.id === extraId) || { id: extraId, name: extraId }
  );
  const room = booking.rooms || {};
  const roomImage = room.thumbnail || room.images?.[0];
  const statusLabel = (booking.status || "pending").replaceAll("-", " ");
  const paymentLabel = PAYMENT_LABELS[booking.payment_status] || "Payment status unavailable";
  const badgeVariant = booking.status === "confirmed" || booking.status === "checked-in"
    ? "confirmed"
    : booking.status === "cancelled" || booking.status === "no-show"
      ? "cancelled"
      : booking.status === "checked-out"
        ? "available"
        : "pending";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/bookings" aria-label="Back to My Bookings">
            <Button variant="ghost" size="sm"><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
          </Link>
          <div>
            <h1 className="font-display text-2xl text-midnight-900">Booking Details</h1>
            <p className="font-body text-sm text-marble-500">Reference: {booking.booking_ref || booking.id}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" />Print / Save PDF
        </Button>
      </div>

      <div className={`flex items-center gap-3 rounded-xl border p-4 ${
        booking.status === "confirmed" || booking.status === "checked-in"
          ? "border-green-200 bg-green-50"
          : booking.status === "cancelled" || booking.status === "no-show"
            ? "border-red-200 bg-red-50"
            : "border-gold-200 bg-gold-50"
      }`}>
        {booking.status === "cancelled" || booking.status === "no-show"
          ? <XCircle className="h-5 w-5 shrink-0 text-red-600" />
          : <CheckCircle className="h-5 w-5 shrink-0 text-green-700" />}
        <div>
          <p className="font-heading text-sm capitalize text-midnight-900">{statusLabel}</p>
          <p className="font-body text-xs text-midnight-600">{STATUS_COPY[booking.status] || "Booking status updated."}</p>
        </div>
        <Badge variant={badgeVariant} className="ml-auto capitalize">{statusLabel}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="overflow-hidden border-gold-200/50">
            {roomImage && (
              <div className="relative h-56 bg-marble-100">
                <Image
                  src={roomImage}
                  alt={room.name || "Booked room"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <Badge variant={badgeVariant} className="absolute left-4 top-4 capitalize">{statusLabel}</Badge>
              </div>
            )}
            <CardContent className="p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-1 text-xs uppercase tracking-wider text-marble-500">Room</p>
                  <h2 className="font-display text-2xl text-midnight-900">{room.name || "Room"}</h2>
                  <p className="mt-1 font-body text-sm capitalize text-marble-500">{room.type || "Accommodation"}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl text-crimson-700">{formatCurrency(booking.total_amount)}</p>
                  <p className="font-body text-xs text-marble-500">Total booking amount</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-lg bg-marble-50 p-3">
                  <CalendarDays className="mb-2 h-4 w-4 text-gold-600" />
                  <p className="text-xs text-marble-500">Check-in</p>
                  <p className="font-heading text-sm text-midnight-800">{formatDate(booking.check_in)}</p>
                </div>
                <div className="rounded-lg bg-marble-50 p-3">
                  <CalendarDays className="mb-2 h-4 w-4 text-gold-600" />
                  <p className="text-xs text-marble-500">Check-out</p>
                  <p className="font-heading text-sm text-midnight-800">{formatDate(booking.check_out)}</p>
                </div>
                <div className="rounded-lg bg-marble-50 p-3">
                  <Clock className="mb-2 h-4 w-4 text-gold-600" />
                  <p className="text-xs text-marble-500">Duration</p>
                  <p className="font-heading text-sm text-midnight-800">{booking.nights} night{booking.nights === 1 ? "" : "s"}</p>
                </div>
                <div className="rounded-lg bg-marble-50 p-3">
                  <Users className="mb-2 h-4 w-4 text-gold-600" />
                  <p className="text-xs text-marble-500">Guests</p>
                  <p className="font-heading text-sm text-midnight-800">{booking.guests}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gold-200/50">
            <CardHeader><CardTitle className="text-lg">Guest Information</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-marble-500" />
                <div><p className="text-xs text-marble-500">Lead guest</p><p className="font-heading text-sm text-midnight-800">{booking.guest_name || "Not provided"}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-marble-500" />
                <div><p className="text-xs text-marble-500">Email</p><p className="break-all font-body text-sm text-midnight-700">{booking.guest_email || "Not provided"}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-marble-500" />
                <div><p className="text-xs text-marble-500">Phone</p><p className="font-body text-sm text-midnight-700">{booking.guest_phone || "Not provided"}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-marble-500" />
                <div><p className="text-xs text-marble-500">Booked on</p><p className="font-body text-sm text-midnight-700">{formatDate(booking.created_at)}</p></div>
              </div>
              {booking.special_requests && (
                <div className="rounded-lg border border-gold-200 bg-gold-50 p-4 sm:col-span-2">
                  <p className="mb-1 text-xs uppercase tracking-wider text-gold-700">Special requests</p>
                  <p className="font-body text-sm text-midnight-700">{booking.special_requests}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {room.amenities?.length > 0 && (
            <Card className="border-gold-200/50">
              <CardHeader><CardTitle className="text-lg">Room Amenities</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {room.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 font-body text-sm text-midnight-700">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-600" />{amenity}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <aside className="space-y-6">
          <Card className="border-gold-200/50">
            <CardHeader><CardTitle className="text-lg">Price Breakdown</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-marble-600">Room · {booking.nights} night{booking.nights === 1 ? "" : "s"}</span>
                <span className="text-right text-midnight-800">{formatCurrency(booking.room_total)}</span>
              </div>
              {extras.length > 0 && (
                <div className="space-y-2 border-t border-marble-200 pt-3">
                  <p className="text-xs uppercase tracking-wider text-marble-500">Add-ons</p>
                  {extras.map((extra) => (
                    <p key={extra.id} className="text-sm text-midnight-700">{extra.name}</p>
                  ))}
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-marble-600">Add-ons total</span>
                    <span className="text-right text-midnight-800">{formatCurrency(booking.extras_total)}</span>
                  </div>
                </div>
              )}
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-marble-600">Taxes and fees</span>
                <span className="text-right text-midnight-800">{formatCurrency(booking.tax)}</span>
              </div>
              <div className="flex justify-between border-t-2 border-gold-300 pt-3 font-heading">
                <span className="text-midnight-900">Total</span>
                <span className="text-lg text-crimson-700">{formatCurrency(booking.total_amount)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gold-200/50">
            <CardHeader><CardTitle className="text-lg">Payment</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-gold-600" />
                <div>
                  <p className="font-heading text-sm text-midnight-800">{paymentLabel}</p>
                  <p className="font-body text-xs text-marble-500">Payment status</p>
                </div>
              </div>
              {booking.razorpay_payment_id && (
                <div className="border-t border-marble-200 pt-3">
                  <p className="text-xs text-marble-500">Payment reference</p>
                  <p className="break-all font-body text-xs text-midnight-700">{booking.razorpay_payment_id}</p>
                </div>
              )}
              {booking.loyalty_points_earned > 0 && (
                <div className="border-t border-marble-200 pt-3 text-sm">
                  <span className="text-marble-600">Loyalty points earned</span>
                  <span className="ml-2 font-heading text-midnight-900">{booking.loyalty_points_earned.toLocaleString("en-IN")}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-gold-200/50">
            <CardContent className="p-5">
              <p className="mb-2 font-heading text-sm text-midnight-900">Need to make a change?</p>
              <p className="mb-4 font-body text-xs text-marble-500">Review the cancellation terms for this reservation.</p>
              <Link href="/cancellation" className="inline-flex items-center gap-1 text-sm font-heading text-crimson-700 hover:underline">
                Cancellation policy <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}