"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Users,
  Bed,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Download,
  Printer,
  XCircle,
  CheckCircle,
  Star,
  Wifi,
  Bath,
  Tv,
  Coffee,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const MOCK_DETAIL = {
  id: "BK-2024-001",
  room: "Maharaja Suite",
  roomType: "maharaja-suite",
  status: "confirmed",
  checkIn: "2024-12-28",
  checkOut: "2024-12-31",
  nights: 3,
  guests: 2,
  guestName: "Arjun Mehta",
  guestEmail: "arjun@example.com",
  guestPhone: "+91 98765 43210",
  specialRequests: "Late check-in around 10 PM. Champagne and flower arrangement for anniversary celebration.",
  roomRate: 24900,
  taxes: 13446,
  extras: [
    { name: "Airport Transfer (One Way)", price: 3500 },
    { name: "Couple Spa Package", price: 7500 },
  ],
  subtotal: 74700,
  total: 89700,
  paymentMethod: "Visa •••• 4242",
  paymentStatus: "paid",
  bookedOn: "2024-12-01",
  image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
  amenities: ["Free WiFi", "Spa Bath", "Smart TV", "Nespresso Machine", "24/7 Butler", "Palace View"],
};

export default function BookingDetailPage() {
  const params = useParams();
  const booking = MOCK_DETAIL;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/bookings">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          </Link>
          <div>
            <h1 className="font-display text-2xl text-midnight-900">Booking Details</h1>
            <p className="text-marble-500 text-sm font-body">Ref: {booking.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-1" /> Print
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" /> Invoice
          </Button>
          {booking.status === "confirmed" && (
            <Button variant="destructive" size="sm">
              <XCircle className="w-4 h-4 mr-1" /> Cancel
            </Button>
          )}
        </div>
      </div>

      {/* Status Banner */}
      <div className={`rounded-xl p-4 flex items-center gap-3 ${
        booking.status === "confirmed"
          ? "bg-green-50 border border-green-200"
          : booking.status === "cancelled"
          ? "bg-red-50 border border-red-200"
          : "bg-blue-50 border border-blue-200"
      }`}>
        <CheckCircle className={`w-5 h-5 ${booking.status === "confirmed" ? "text-green-600" : "text-blue-600"}`} />
        <div>
          <p className={`font-heading text-sm ${booking.status === "confirmed" ? "text-green-800" : "text-blue-800"}`}>
            Booking Confirmed
          </p>
          <p className={`text-xs ${booking.status === "confirmed" ? "text-green-600" : "text-blue-600"}`}>
            Your reservation is confirmed. A confirmation email has been sent.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Room Card */}
          <Card className="border-gold-200/50 overflow-hidden">
            <div className="h-56 relative">
              <img src={booking.image} alt={booking.room} className="w-full h-full object-cover" />
              <Badge variant="confirmed" className="absolute top-4 left-4">
                {booking.status}
              </Badge>
            </div>
            <CardContent className="p-6">
              <h2 className="font-display text-2xl text-midnight-900 mb-4">{booking.room}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gold-600" />
                  <div>
                    <p className="text-xs text-marble-500">Check-in</p>
                    <p className="font-heading text-sm text-midnight-800">
                      {new Date(booking.checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gold-600" />
                  <div>
                    <p className="text-xs text-marble-500">Check-out</p>
                    <p className="font-heading text-sm text-midnight-800">
                      {new Date(booking.checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold-600" />
                  <div>
                    <p className="text-xs text-marble-500">Duration</p>
                    <p className="font-heading text-sm text-midnight-800">{booking.nights} Nights</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold-600" />
                  <div>
                    <p className="text-xs text-marble-500">Guests</p>
                    <p className="font-heading text-sm text-midnight-800">{booking.guests} Adults</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Room Amenities */}
          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-lg">Room Amenities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {booking.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-sm text-midnight-700 font-body">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    {amenity}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Guest Information */}
          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-lg">Guest Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-marble-500" />
                <span className="font-heading text-sm text-midnight-800">{booking.guestName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-marble-500" />
                <span className="font-body text-sm text-midnight-700">{booking.guestEmail}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-marble-500" />
                <span className="font-body text-sm text-midnight-700">{booking.guestPhone}</span>
              </div>
              {booking.specialRequests && (
                <div className="mt-4 p-4 bg-marble-100 rounded-lg">
                  <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Special Requests</p>
                  <p className="text-sm text-midnight-700 font-body">{booking.specialRequests}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Payment Sidebar */}
        <div className="space-y-6">
          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-lg">Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm font-body">
                <span className="text-marble-600">Room Rate × {booking.nights} nights</span>
                <span className="text-midnight-800">₹{(booking.roomRate * booking.nights).toLocaleString()}</span>
              </div>
              {booking.extras.map((extra) => (
                <div key={extra.name} className="flex justify-between text-sm font-body">
                  <span className="text-marble-600">{extra.name}</span>
                  <span className="text-midnight-800">₹{extra.price.toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-marble-200 pt-3 flex justify-between text-sm font-body">
                <span className="text-marble-600">Subtotal</span>
                <span className="text-midnight-800">₹{booking.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-marble-600">Taxes & Fees (18% GST)</span>
                <span className="text-midnight-800">₹{booking.taxes.toLocaleString()}</span>
              </div>
              <div className="border-t-2 border-gold-300 pt-3 flex justify-between">
                <span className="font-heading text-midnight-900">Total</span>
                <span className="font-display text-xl text-crimson-700">₹{booking.total.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-lg">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 p-3 bg-marble-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-midnight-600" />
                <div>
                  <p className="font-heading text-sm text-midnight-800">{booking.paymentMethod}</p>
                  <p className="text-xs text-marble-500 font-body">
                    Paid on {new Date(booking.bookedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <Badge variant="available" className="ml-auto">Paid</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gold-200/50">
            <CardContent className="p-5 text-center">
              <Star className="w-8 h-8 text-gold-400 mx-auto mb-2" />
              <p className="font-heading text-sm text-midnight-800 mb-1">Rate Your Stay</p>
              <p className="text-xs text-marble-500 font-body mb-3">
                Share your experience with us
              </p>
              <div className="flex justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-6 h-6 text-marble-300 hover:text-gold-400 cursor-pointer transition-colors" />
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Write a Review
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
