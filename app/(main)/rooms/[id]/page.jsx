"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Maximize,
  Star,
  Calendar,
  Check,
  Crown,
  Minus,
  Plus,
  Baby,
  User,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import RoomGallery from "@/components/rooms/RoomGallery";
import RoomAmenities from "@/components/rooms/RoomAmenities";
import { formatPrice } from "@/lib/formatters";
import { getRoomTypeName } from "@/lib/room-utils";

export default function RoomDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch room from API
  useEffect(() => {
    async function loadRoom() {
      setLoading(true);
      try {
        const res = await fetch(`/api/rooms/${params.id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Room not found");
        setRoom(data.room || data);
        setReviews(data.reviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) loadRoom();
  }, [params.id]);

  // Booking sidebar state
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [adults, setAdults] = useState(
    parseInt(searchParams.get("adults") || "1")
  );
  const [children, setChildren] = useState(
    parseInt(searchParams.get("children") || "0")
  );

  const totalGuests = adults + children;

  // Calculate nights
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  // Minimum check-in date (today)
  const today = new Date().toISOString().split("T")[0];

  // Minimum check-out date (day after check-in)
  const minCheckOut = useMemo(() => {
    if (!checkIn) return today;
    const d = new Date(checkIn);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, [checkIn, today]);

  // Estimated total
  const estimatedTotal = nights > 0 ? nights * (room?.base_price || 0) : 0;

  // Build booking URL with params
  const bookingUrl = useMemo(() => {
    if (!room) return "/booking";
    const p = new URLSearchParams({ room: room.slug || room.id });
    if (checkIn) p.set("checkIn", checkIn);
    if (checkOut) p.set("checkOut", checkOut);
    if (adults) p.set("adults", adults.toString());
    if (children) p.set("children", children.toString());
    return `/booking?${p.toString()}`;
  }, [room, checkIn, checkOut, adults, children]);

  if (loading) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-marble-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-4" />
          <p className="font-body text-midnight-500">Loading room details...</p>
        </div>
      </div>
    );
  }

  if (!room || error) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-marble-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🏰</p>
          <h2 className="font-heading text-2xl text-midnight-800 mb-4">Room Not Found</h2>
          <Link href="/rooms">
            <Button variant="outline">Back to Rooms</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Determine bed type
  const bedType = room.bed_type || 
    (room.amenities || []).find(
      (a) =>
        a.toLowerCase().includes("king") ||
        a.toLowerCase().includes("queen") ||
        a.toLowerCase().includes("double") ||
        a.toLowerCase().includes("bed")
    ) || "Luxury Bed";

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";
  const roomSize = room.size_sqft ? `${room.size_sqft} sq ft` : room.size || "Spacious";
  const roomTypeName = getRoomTypeName(room.name);

  return (
    <div className="pt-28 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-body text-midnight-500 mb-6">
          <Link href="/rooms" className="hover:text-crimson-700 transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            All Rooms
          </Link>
          <span>/</span>
          <span className="text-midnight-800">{roomTypeName}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <RoomGallery images={room.images || [room.thumbnail].filter(Boolean)} roomName={roomTypeName} />

            {/* Room Info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="gold">{roomTypeName}</Badge>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.round(parseFloat(avgRating)) ? 'fill-gold-400 text-gold-400' : 'text-marble-300'}`} />
                  ))}
                  <span className="text-midnight-500 text-sm ml-1">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
                </div>
              </div>

              <h1 className="font-display text-3xl md:text-4xl text-crimson-700 mb-4">
                {roomTypeName}
              </h1>

              <p className="font-body text-midnight-600 text-lg leading-relaxed mb-6">
                {room.description}. Immerse yourself in the grandeur of Rajmahal&apos;s royal heritage
                with hand-crafted furnishings, silk textiles, and breathtaking views. Every detail
                has been curated to make you feel like true royalty.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Users className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">Up to {room.capacity}</p>
                  <p className="text-midnight-500 text-xs">Guests</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Maximize className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">{roomSize}</p>
                  <p className="text-midnight-500 text-xs">Room Size</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Crown className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">{bedType}</p>
                  <p className="text-midnight-500 text-xs">Bed Type</p>
                </div>
              </div>

              {/* Amenities */}
              <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-4">
                Room Amenities
              </h3>
              <RoomAmenities amenities={room.amenities || []} />

              {/* Features */}
              {(room.features || []).length > 0 && (
              <>
              <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-4 mt-8">
                Special Features
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {(room.features || []).map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-peacock-500" />
                    <span className="font-body text-midnight-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              </>
              )}

              {/* Policies */}
              <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-4 mt-8">
                Room Policies
              </h3>
              <div className="bg-white rounded-xl border border-marble-200 p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-gold-600 mt-0.5" />
                  <div>
                    <p className="font-heading text-sm font-medium text-midnight-800">Check-in / Check-out</p>
                    <p className="text-midnight-500 text-xs font-body">Check-in: 2:00 PM — Check-out: 11:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-gold-600 mt-0.5" />
                  <div>
                    <p className="font-heading text-sm font-medium text-midnight-800">Max Guests</p>
                    <p className="text-midnight-500 text-xs font-body">Up to {room.capacity} guests (adults + children). Children under 5 stay free.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="w-4 h-4 text-gold-600 mt-0.5" />
                  <div>
                    <p className="font-heading text-sm font-medium text-midnight-800">Cancellation</p>
                    <p className="text-midnight-500 text-xs font-body">Free cancellation up to 48 hours before check-in. 50% charge within 48 hours.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-2xl shadow-xl border border-marble-200 p-6">
              {/* Price */}
              <div className="text-center mb-6 pb-6 border-b border-marble-200">
                <p className="text-midnight-500 text-sm font-body mb-1">Starting from</p>
                <p className="font-display text-3xl text-crimson-700">
                  {formatPrice(room.base_price)}
                </p>
                <p className="text-midnight-400 text-sm font-body">per night</p>
                {room.weekend_price && (
                <p className="text-gold-600 text-xs font-heading mt-2">
                  Weekend: {formatPrice(room.weekend_price)}/night
                </p>
                )}
              </div>

              {/* Booking Form */}
              <div className="space-y-4 mb-6">
                {/* Check In */}
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-1">
                    Check In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    min={today}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      if (checkOut && e.target.value >= checkOut) setCheckOut("");
                    }}
                    className="w-full border border-marble-300 rounded-lg px-4 py-2.5 font-body text-sm focus:ring-2 focus:ring-gold-400 focus:outline-none"
                  />
                </div>

                {/* Check Out */}
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-1">
                    Check Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={minCheckOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-marble-300 rounded-lg px-4 py-2.5 font-body text-sm focus:ring-2 focus:ring-gold-400 focus:outline-none"
                  />
                </div>

                {/* Guest Selector */}
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                    Guests
                  </label>

                  {/* Adults */}
                  <div className="flex items-center justify-between bg-marble-50 rounded-lg px-4 py-3 border border-marble-200">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-midnight-500" />
                      <span className="font-body text-sm text-midnight-700">Adults</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        disabled={adults <= 1}
                        className="w-7 h-7 rounded-full border border-marble-300 flex items-center justify-center text-midnight-600 hover:bg-crimson-50 hover:border-crimson-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-heading font-semibold text-midnight-900 w-5 text-center">
                        {adults}
                      </span>
                      <button
                        onClick={() => setAdults((a) => (a < 20 ? a + 1 : a))}
                        disabled={adults >= 20}
                        className="w-7 h-7 rounded-full border border-marble-300 flex items-center justify-center text-midnight-600 hover:bg-crimson-50 hover:border-crimson-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between bg-marble-50 rounded-lg px-4 py-3 border border-marble-200 mt-2">
                    <div className="flex items-center gap-2">
                      <Baby className="w-4 h-4 text-midnight-500" />
                      <div>
                        <span className="font-body text-sm text-midnight-700">Children</span>
                        <span className="font-body text-[10px] text-midnight-400 block">Ages 0–12 · <span className="text-green-600 font-semibold">Stay FREE</span></span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setChildren((c) => Math.max(0, c - 1))}
                        disabled={children <= 0}
                        className="w-7 h-7 rounded-full border border-marble-300 flex items-center justify-center text-midnight-600 hover:bg-crimson-50 hover:border-crimson-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-heading font-semibold text-midnight-900 w-5 text-center">
                        {children}
                      </span>
                      <button
                        onClick={() => setChildren((c) => (c < 10 ? c + 1 : c))}
                        disabled={children >= 10}
                        className="w-7 h-7 rounded-full border border-marble-300 flex items-center justify-center text-midnight-600 hover:bg-crimson-50 hover:border-crimson-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Capacity indicator */}
                  <p className="text-[10px] text-midnight-400 font-body mt-1.5 flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {adults} {adults === 1 ? "adult" : "adults"}{children > 0 ? ` + ${children} ${children === 1 ? "child" : "children"} (free)` : ""} · Room fits up to {room.capacity} adults
                  </p>
                </div>
              </div>

              {/* Price summary when dates are selected */}
              {nights > 0 && (
                <div className="bg-marble-50 rounded-xl p-4 mb-4 border border-marble-200">
                  <div className="flex justify-between text-sm font-body text-midnight-600 mb-2">
                    <span>{formatPrice(room.base_price)} × {nights} {nights === 1 ? "night" : "nights"}</span>
                    <span className="font-heading font-semibold">{formatPrice(estimatedTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-body text-midnight-400 mb-2">
                    <span>Taxes &amp; fees (18%)</span>
                    <span>{formatPrice(Math.round(estimatedTotal * 0.18))}</span>
                  </div>
                  <div className="border-t border-marble-300 pt-2 mt-2 flex justify-between">
                    <span className="font-heading font-bold text-midnight-900">Estimated Total</span>
                    <span className="font-display text-lg text-crimson-700">{formatPrice(Math.round(estimatedTotal * 1.18))}</span>
                  </div>
                </div>
              )}

              <Link href={bookingUrl}>
                <Button variant="default" size="lg" className="w-full mb-3">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book This Room
                </Button>
              </Link>

              <Link href={bookingUrl}>
                <Button variant="outlineGold" size="default" className="w-full">
                  Check Availability
                </Button>
              </Link>

              {/* Info */}
              <div className="mt-6 pt-6 border-t border-marble-200 space-y-2">
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Free cancellation up to 48hrs
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Breakfast included
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Complimentary Wi-Fi
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Welcome drink on arrival
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
