"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import {
  BedDouble, User, Sparkles, CreditCard,
  Check, ArrowRight, ArrowLeft, Calendar, Users, Minus, Plus,
  Shield, Phone, Star, Clock, Heart, Gift,
  Crown, Utensils, Car, Baby, Gem, Ticket, Flower2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EXTRAS } from "@/lib/constants";
import { formatPrice } from "@/lib/formatters";
import useAuthStore from "@/stores/authStore";
import { launchRazorpayCheckout } from "@/lib/razorpay-checkout";
import { getRoomTypeSlug, groupRoomsByType } from "@/lib/room-utils";

const steps = [
  { id: 1, label: "Room & Dates", icon: BedDouble },
  { id: 2, label: "Guest Details", icon: User },
  { id: 3, label: "Royal Add-Ons", icon: Sparkles },
  { id: 4, label: "Review & Pay", icon: CreditCard },
];

/* ── Category icons & colors for add-ons ── */
const categoryIcons = {
  Wellness: Heart, Dining: Utensils, Transport: Car, Romance: Flower2,
  Celebrations: Gift, Family: Baby, VIP: Crown, Experiences: Ticket,
};
const categoryColors = {
  Wellness: "text-crimson-600 bg-crimson-50 border-crimson-200",
  Dining: "text-gold-600 bg-gold-50 border-gold-200",
  Transport: "text-blue-600 bg-blue-50 border-blue-200",
  Romance: "text-pink-600 bg-pink-50 border-pink-200",
  Celebrations: "text-saffron-600 bg-saffron-50 border-saffron-200",
  Family: "text-emerald-600 bg-emerald-50 border-emerald-200",
  VIP: "text-purple-600 bg-purple-50 border-purple-200",
  Experiences: "text-teal-600 bg-teal-50 border-teal-200",
};

/* ── Room preview images ── */
const roomImages = {
  "maharaja-suite": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80",
  "royal-heritage": "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&q=80",
  "grand-deluxe": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80",
  "courtyard-room": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&q=80",
  "throne-terrace": "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=400&q=80",
  "sheesh-mahal-suite": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80",
  "zenana-retreat": "https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=400&q=80",
  "durbar-hall-suite": "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&q=80",
  "peacock-pavilion": "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&q=80",
  "hawa-mahal-room": "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=400&q=80",
  "royal-family-wing": "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=400&q=80",
  "diwan-e-khas": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
};

const PHONE_COUNTRY_CODES = [
  { value: "+91", label: "India (+91)" },
  { value: "+1", label: "US / Canada (+1)" },
  { value: "+44", label: "UK (+44)" },
  { value: "+971", label: "UAE (+971)" },
  { value: "+61", label: "Australia (+61)" },
  { value: "+65", label: "Singapore (+65)" },
  { value: "+49", label: "Germany (+49)" },
  { value: "+33", label: "France (+33)" },
  { value: "+81", label: "Japan (+81)" },
];

function splitPhoneNumber(phone) {
  const rawPhone = String(phone || "").trim();
  if (!rawPhone.startsWith("+")) {
    return { callingCode: "+91", nationalNumber: rawPhone.replace(/\D/g, "") };
  }

  const digits = rawPhone.replace(/\D/g, "");
  const matchingCountry = [...PHONE_COUNTRY_CODES]
    .sort((left, right) => right.value.length - left.value.length)
    .find((country) => digits.startsWith(country.value.slice(1)));

  return matchingCountry
    ? { callingCode: matchingCountry.value, nationalNumber: digits.slice(matchingCountry.value.length - 1) }
    : { callingCode: "+91", nationalNumber: rawPhone };
}

function normalizePhoneNumber(phone, callingCode) {
  const rawPhone = String(phone || "").trim();
  if (!rawPhone) return "";
  if (rawPhone.startsWith("+")) return `+${rawPhone.replace(/\D/g, "")}`;

  const digits = rawPhone.replace(/\D/g, "").replace(/^0+/, "");
  if (!digits) return "";

  const dialDigits = callingCode.slice(1);
  if (digits.startsWith(dialDigits) && digits.length > 10) return `+${digits}`;
  return `${callingCode}${digits}`;
}

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedRoom = searchParams.get("room") || "";
  const { user, profile } = useAuthStore();

  const [availableRooms, setAvailableRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [pendingBookingRef, setPendingBookingRef] = useState(null);

  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    roomId: preselectedRoom,
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    adults: parseInt(searchParams.get("adults") || "2"),
    children: parseInt(searchParams.get("children") || "0"),
    name: "",
    email: "",
    phone: "",
    phoneCountryCode: "+91",
    smsOptIn: false,
    nationality: "",
    arrivalTime: "",
    specialRequests: "",
    extras: [],
    agreeTerms: false,
  });
  const [addOnFilter, setAddOnFilter] = useState("All");

  // Fetch rooms from API
  useEffect(() => {
    async function loadRooms() {
      try {
        const res = await fetch("/api/rooms");
        const data = await res.json();
        if (res.ok) setAvailableRooms(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load rooms:", err);
      } finally {
        setRoomsLoading(false);
      }
    }
    loadRooms();
  }, []);

  // Pre-fill guest details from auth profile
  useEffect(() => {
    if (profile) {
      const savedPhone = splitPhoneNumber(profile.phone);
      setBooking(prev => ({
        ...prev,
        name: prev.name || profile.full_name || "",
        email: prev.email || profile.email || user?.email || "",
        phone: prev.phone || savedPhone.nationalNumber,
        phoneCountryCode: prev.phone ? prev.phoneCountryCode : savedPhone.callingCode,
        nationality: prev.nationality || profile.nationality || "",
      }));
    }
  }, [profile, user]);

  const bookingRoomTypes = useMemo(() => groupRoomsByType(availableRooms), [availableRooms]);
  const selectedRoom = bookingRoomTypes.find((r) =>
    r.slug === booking.roomId
    || r.id === booking.roomId
    || r.typeSlug === getRoomTypeSlug(booking.roomId)
  );

  const updateBooking = (key, value) => {
    setBooking((prev) => ({ ...prev, [key]: value }));
  };

  const toggleExtra = (extraId) => {
    setBooking((prev) => ({
      ...prev,
      extras: prev.extras.includes(extraId)
        ? prev.extras.filter((e) => e !== extraId)
        : [...prev.extras, extraId],
    }));
  };

  const nights = booking.checkIn && booking.checkOut
    ? Math.max(0, Math.ceil((new Date(booking.checkOut) - new Date(booking.checkIn)) / (1000 * 60 * 60 * 24)))
    : 0;

  const roomTotal = selectedRoom ? (selectedRoom.base_price || selectedRoom.basePrice || 0) * nights : 0;
  const extrasTotal = booking.extras.reduce((sum, id) => {
    const extra = EXTRAS.find((e) => e.id === id);
    return sum + (extra ? extra.price : 0);
  }, 0);
  const taxes = Math.round((roomTotal + extrasTotal) * 0.18);
  const grandTotal = roomTotal + extrasTotal + taxes;

  /* Group extras by category */
  const extraCategories = useMemo(() => {
    const cats = {};
    EXTRAS.forEach((e) => {
      if (!cats[e.category]) cats[e.category] = [];
      cats[e.category].push(e);
    });
    return cats;
  }, []);

  const filteredExtras = addOnFilter === "All" ? EXTRAS : EXTRAS.filter((e) => e.category === addOnFilter);

  /* Validation */
  const step1Valid = booking.roomId && booking.checkIn && booking.checkOut && nights > 0;
  const internationalPhone = normalizePhoneNumber(booking.phone, booking.phoneCountryCode);
  const isInternationalPhoneValid = /^\+[1-9]\d{7,14}$/.test(internationalPhone);
  const step2Valid = booking.name.trim() && booking.email.trim() && booking.phone.trim()
    && (!booking.smsOptIn || isInternationalPhoneValid);
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-marble-50">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      {/* Hero Header */}
      <section className="bg-midnight-950 pt-36 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 80% 50%, #D4AF37 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }} />
        </div>
        <div className="royal-container text-center relative z-10">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Reserve Your Stay ✦</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Book Your Royal Experience</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            Select your room, customise your stay with royal add-ons, and prepare for an unforgettable palace retreat.
          </p>
        </div>
      </section>

      <div className="royal-container py-10">
        {/* Steps Progress */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center">
                  <button
                    onClick={() => isDone && setStep(s.id)}
                    className="flex flex-col items-center group"
                    disabled={!isDone && !isActive}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isDone
                          ? "bg-peacock-500 text-white shadow-md cursor-pointer group-hover:bg-peacock-600"
                          : isActive
                          ? "bg-crimson-700 text-marble-50 shadow-lg ring-4 ring-crimson-700/20"
                          : "bg-marble-200 text-midnight-400"
                      }`}
                    >
                      {isDone ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                    </div>
                    <span className={`text-xs font-heading mt-2 tracking-wider transition-colors ${
                      isActive ? "text-crimson-700 font-semibold" : isDone ? "text-peacock-600" : "text-midnight-400"
                    }`}>
                      {s.label}
                    </span>
                  </button>
                  {i < steps.length - 1 && (
                    <div className={`w-12 sm:w-16 md:w-24 h-0.5 mx-1 sm:mx-2 transition-colors duration-300 ${step > s.id ? "bg-peacock-500" : "bg-marble-200"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ═══ Main Form Area ═══ */}
          <div className="lg:col-span-2 space-y-6">

            {/* ━━ STEP 1: Room & Dates ━━ */}
            {step === 1 && (
              <>
                <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-1">Select Your Room</h2>
                  <p className="text-midnight-400 font-body text-sm mb-6">Choose from our collection of royal accommodations</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {roomsLoading ? (
                    <div className="col-span-2 text-center py-12">
                      <div className="inline-block w-8 h-8 border-3 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-3" />
                      <p className="text-midnight-400 font-body text-sm">Loading rooms...</p>
                    </div>
                  ) : bookingRoomTypes.map((room) => {
                      const roomKey = room.slug || room.id;
                      const isSelected = booking.roomId === roomKey || booking.roomId === room.id;
                      const price = room.base_price || room.basePrice || 0;
                      const roomImg = room.thumbnail || (room.images && room.images[0]) || roomImages[room.slug] || "";
                      const roomSize = room.size_sqft ? `${room.size_sqft} sq ft` : room.size || "";
                      return (
                        <button
                          key={room.id}
                          onClick={() => updateBooking("roomId", roomKey)}
                          className={`text-left rounded-xl border-2 transition-all duration-300 overflow-hidden group ${
                            isSelected
                              ? "border-crimson-700 shadow-lg ring-2 ring-crimson-700/20"
                              : "border-marble-200 hover:border-gold-400 hover:shadow-md"
                          }`}
                        >
                          <div className="h-32 bg-cover bg-center relative"
                            style={{ backgroundImage: `url('${roomImg}')` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/70 to-transparent" />
                            {isSelected && (
                              <div className="absolute top-2 right-2 w-6 h-6 bg-crimson-700 rounded-full flex items-center justify-center">
                                <Check className="w-3.5 h-3.5 text-white" />
                              </div>
                            )}
                            <div className="absolute bottom-2 left-3">
                              <span className="text-gold-400 font-heading text-sm font-semibold">
                                {formatPrice(price)}<span className="text-marble-300 text-xs">/night</span>
                              </span>
                            </div>
                          </div>
                          <div className="p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-heading font-semibold text-midnight-950 text-sm">{room.name}</span>
                            </div>
                            <p className="text-[11px] text-peacock-700">
                              {room.availableCount} {room.availableCount === 1 ? "room" : "rooms"} available
                            </p>
                            <div className="flex items-center gap-3 text-xs text-midnight-400 font-body">
                              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {room.capacity}</span>
                              {roomSize && <span>{roomSize}</span>}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {(room.amenities || []).slice(0, 3).map((a) => (
                                <span key={a} className="text-[10px] bg-marble-100 text-midnight-500 px-1.5 py-0.5 rounded">{a}</span>
                              ))}
                              {(room.amenities || []).length > 3 && (
                                <span className="text-[10px] text-gold-600 px-1.5 py-0.5">+{room.amenities.length - 3} more</span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected room details */}
                  {selectedRoom && (
                    <div className="mt-6 bg-crimson-50/50 border border-crimson-200/50 rounded-xl p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-heading font-semibold text-crimson-700 text-lg">{selectedRoom.name}</p>
                          <p className="text-midnight-500 text-sm font-body">{selectedRoom.short_description || selectedRoom.description}</p>
                        </div>
                        <Link href={`/rooms/${selectedRoom.slug || selectedRoom.id}`} className="text-xs text-gold-600 hover:text-gold-700 font-heading underline whitespace-nowrap ml-4">
                          View Full Details →
                        </Link>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(selectedRoom.amenities || []).map((a) => (
                          <span key={a} className="text-xs bg-white text-midnight-600 px-2 py-1 rounded-full border border-marble-200">{a}</span>
                        ))}
                      </div>
                      {(selectedRoom.features || []).length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {(selectedRoom.features || []).map((f) => (
                            <span key={f} className="text-xs bg-gold-50 text-gold-700 px-2 py-1 rounded-full border border-gold-200">✦ {f}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Dates & Guests */}
                <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-1">Dates & Guests</h2>
                  <p className="text-midnight-400 font-body text-sm mb-6">When would you like to stay?</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                        <Calendar className="w-3.5 h-3.5 inline mr-1.5" />Check In
                      </label>
                      <input type="date" min={todayStr} value={booking.checkIn}
                        onChange={(e) => updateBooking("checkIn", e.target.value)}
                        className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body text-midnight-800 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                        <Calendar className="w-3.5 h-3.5 inline mr-1.5" />Check Out
                      </label>
                      <input type="date" min={booking.checkIn || todayStr} value={booking.checkOut}
                        onChange={(e) => updateBooking("checkOut", e.target.value)}
                        className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body text-midnight-800 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {nights > 0 && (
                    <div className="bg-gold-50 border border-gold-200 rounded-lg px-4 py-2.5 mb-6 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold-600" />
                      <span className="text-sm font-body text-gold-700">
                        <strong>{nights} night{nights > 1 ? "s" : ""}</strong> — Check-in 2:00 PM · Check-out 11:00 AM
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-3">Adults</label>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateBooking("adults", Math.max(1, booking.adults - 1))}
                          className="w-10 h-10 rounded-full border border-marble-300 flex items-center justify-center hover:bg-crimson-50 hover:border-crimson-300 transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-heading text-xl text-midnight-950 w-8 text-center font-semibold">{booking.adults}</span>
                        <button onClick={() => updateBooking("adults", Math.min(20, booking.adults + 1))}
                          className="w-10 h-10 rounded-full border border-marble-300 flex items-center justify-center hover:bg-crimson-50 hover:border-crimson-300 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-3">
                        Children <span className="normal-case tracking-normal text-midnight-300">(0–12 yrs)</span>
                        <span className="block text-[11px] text-green-600 font-body normal-case tracking-normal mt-0.5">✦ Children stay FREE</span>
                      </label>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateBooking("children", Math.max(0, booking.children - 1))}
                          className="w-10 h-10 rounded-full border border-marble-300 flex items-center justify-center hover:bg-crimson-50 hover:border-crimson-300 transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-heading text-xl text-midnight-950 w-8 text-center font-semibold">{booking.children}</span>
                        <button onClick={() => updateBooking("children", Math.min(20, booking.children + 1))}
                          className="w-10 h-10 rounded-full border border-marble-300 flex items-center justify-center hover:bg-crimson-50 hover:border-crimson-300 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ━━ STEP 2: Guest Details ━━ */}
            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-1">Guest Information</h2>
                <p className="text-midnight-400 font-body text-sm mb-6">Please provide the lead guest&apos;s details</p>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                        Full Name <span className="text-crimson-500">*</span>
                      </label>
                      <input type="text" value={booking.name}
                        onChange={(e) => updateBooking("name", e.target.value)}
                        placeholder="e.g., Priya Sharma"
                        className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                        Phone Number <span className="text-crimson-500">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country calling code"
                          value={booking.phoneCountryCode}
                          onChange={(e) => updateBooking("phoneCountryCode", e.target.value)}
                          className="w-36 shrink-0 border border-marble-300 rounded-xl px-3 py-3 font-body text-midnight-800 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none bg-white"
                        >
                          {PHONE_COUNTRY_CODES.map((country) => (
                            <option key={country.value} value={country.value}>{country.label}</option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          value={booking.phone}
                          onChange={(e) => updateBooking("phone", e.target.value)}
                          placeholder="98765 43210"
                          className="min-w-0 flex-1 border border-marble-300 rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all"
                        />
                      </div>
                      <p className="mt-1 text-xs text-midnight-400 font-body">
                        Choose your country code. Your number will be sent in international format.
                      </p>
                    </div>
                  </div>
                  <label className="flex items-start gap-3 text-sm text-midnight-500 font-body">
                    <input
                      type="checkbox"
                      checked={booking.smsOptIn}
                      onChange={(e) => updateBooking("smsOptIn", e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-marble-300 text-gold-500 focus:ring-gold-400"
                    />
                    <span>I agree to receive transactional booking updates by SMS. Message and data rates may apply.</span>
                  </label>
                  {booking.smsOptIn && !isInternationalPhoneValid && (
                    <p role="alert" className="-mt-3 text-sm text-crimson-600 font-body">
                      Enter a valid mobile number with the selected country code to receive SMS updates.
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">
                        Email Address <span className="text-crimson-500">*</span>
                      </label>
                      <input type="email" value={booking.email}
                        onChange={(e) => updateBooking("email", e.target.value)}
                        placeholder="priya@example.com"
                        className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">Nationality</label>
                      <select value={booking.nationality}
                        onChange={(e) => updateBooking("nationality", e.target.value)}
                        className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body text-midnight-800 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all bg-white">
                        <option value="">Select nationality</option>
                        <option value="IN">Indian</option>
                        <option value="US">American</option>
                        <option value="GB">British</option>
                        <option value="AE">UAE</option>
                        <option value="AU">Australian</option>
                        <option value="DE">German</option>
                        <option value="FR">French</option>
                        <option value="JP">Japanese</option>
                        <option value="SG">Singaporean</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">Expected Arrival Time</label>
                    <select value={booking.arrivalTime}
                      onChange={(e) => updateBooking("arrivalTime", e.target.value)}
                      className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body text-midnight-800 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none transition-all bg-white">
                      <option value="">Select expected arrival</option>
                      <option value="10:00-12:00">10:00 AM – 12:00 PM (Early, add-on required)</option>
                      <option value="12:00-14:00">12:00 PM – 2:00 PM</option>
                      <option value="14:00-16:00">2:00 PM – 4:00 PM (Standard check-in)</option>
                      <option value="16:00-18:00">4:00 PM – 6:00 PM</option>
                      <option value="18:00-20:00">6:00 PM – 8:00 PM</option>
                      <option value="20:00-22:00">8:00 PM – 10:00 PM</option>
                      <option value="22:00+">After 10:00 PM (Late arrival)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-heading text-midnight-500 tracking-wider uppercase block mb-2">Special Requests & Preferences</label>
                    <textarea value={booking.specialRequests}
                      onChange={(e) => updateBooking("specialRequests", e.target.value)}
                      rows={4}
                      placeholder="Any special requests? Honeymoon setup, dietary restrictions, wheelchair access, high floor preference, pillow type..."
                      className="w-full border border-marble-300 rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-gold-400 focus:border-gold-400 focus:outline-none resize-none transition-all"
                    />
                  </div>

                  {/* Quick tags */}
                  <div>
                    <p className="text-xs text-midnight-400 font-heading tracking-wider uppercase mb-2">Quick Add</p>
                    <div className="flex flex-wrap gap-2">
                      {["High Floor", "Quiet Room", "Extra Pillows", "Vegetarian Meals", "Anniversary Trip", "Honeymoon", "Birthday Celebration", "Wheelchair Access", "Allergy-Free Bedding", "Airport Pickup Needed"].map((tag) => (
                        <button key={tag}
                          onClick={() => {
                            const current = booking.specialRequests;
                            if (!current.includes(tag)) {
                              updateBooking("specialRequests", current ? `${current}, ${tag}` : tag);
                            }
                          }}
                          className="text-xs px-3 py-1.5 rounded-full border border-marble-200 text-midnight-500 hover:border-gold-400 hover:text-gold-600 hover:bg-gold-50 transition-all font-body">
                          + {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ━━ STEP 3: Royal Add-Ons ━━ */}
            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-1">Royal Add-On Services</h2>
                <p className="text-midnight-400 font-body text-sm mb-6">
                  Enhance your stay with curated experiences — {booking.extras.length} selected
                </p>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-marble-100">
                  <button onClick={() => setAddOnFilter("All")}
                    className={`text-xs font-heading px-3 py-1.5 rounded-full transition-all ${
                      addOnFilter === "All" ? "bg-midnight-950 text-marble-50" : "bg-marble-100 text-midnight-500 hover:bg-marble-200"
                    }`}>
                    All ({EXTRAS.length})
                  </button>
                  {Object.keys(extraCategories).map((cat) => {
                    const CatIcon = categoryIcons[cat] || Sparkles;
                    return (
                      <button key={cat} onClick={() => setAddOnFilter(cat)}
                        className={`text-xs font-heading px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                          addOnFilter === cat ? "bg-midnight-950 text-marble-50" : "bg-marble-100 text-midnight-500 hover:bg-marble-200"
                        }`}>
                        <CatIcon className="w-3 h-3" />
                        {cat} ({extraCategories[cat].length})
                      </button>
                    );
                  })}
                </div>

                {/* Add-on cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredExtras.map((extra) => {
                    const isSelected = booking.extras.includes(extra.id);
                    const colorClass = categoryColors[extra.category] || "text-midnight-600 bg-marble-50 border-marble-200";
                    const CatIcon = categoryIcons[extra.category] || Sparkles;
                    return (
                      <button key={extra.id} onClick={() => toggleExtra(extra.id)}
                        className={`text-left p-4 rounded-xl border-2 transition-all duration-200 group relative ${
                          isSelected ? "border-gold-400 bg-gold-50/50 shadow-md" : "border-marble-200 hover:border-gold-300 hover:shadow-sm"
                        }`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${colorClass.split(" ").slice(1, 3).join(" ")}`}>
                                <CatIcon className={`w-3.5 h-3.5 ${colorClass.split(" ")[0]}`} />
                              </span>
                              <p className="font-heading font-semibold text-midnight-950 text-sm truncate">{extra.name}</p>
                            </div>
                            {extra.desc && (
                              <p className="text-midnight-400 text-xs font-body ml-8 line-clamp-1">{extra.desc}</p>
                            )}
                          </div>
                          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                            <span className="font-heading font-semibold text-gold-600 text-sm">{formatPrice(extra.price)}</span>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              isSelected ? "border-gold-400 bg-gold-400" : "border-marble-300 group-hover:border-gold-300"
                            }`}>
                              {isSelected && <Check className="w-3 h-3 text-midnight-950" />}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {booking.extras.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-marble-100">
                    <p className="text-sm font-heading text-midnight-600 mb-2">Selected Add-Ons ({booking.extras.length})</p>
                    <div className="flex flex-wrap gap-2">
                      {booking.extras.map((id) => {
                        const extra = EXTRAS.find((e) => e.id === id);
                        return extra ? (
                          <span key={id} onClick={() => toggleExtra(id)}
                            className="text-xs bg-gold-100 text-gold-700 px-3 py-1.5 rounded-full border border-gold-200 cursor-pointer hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors font-body">
                            {extra.name} ✕
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ━━ STEP 4: Review & Pay ━━ */}
            {step === 4 && (
              <div className="space-y-6">
                {/* Booking Review */}
                <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-6">Review Your Booking</h2>

                  {selectedRoom && (
                    <div className="flex gap-4 p-4 bg-marble-50 rounded-xl mb-5">
                      <div className="w-24 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url('${selectedRoom.thumbnail || (selectedRoom.images && selectedRoom.images[0]) || roomImages[selectedRoom.slug] || ""}')` }}
                      />
                      <div>
                        <p className="font-heading font-semibold text-crimson-700">{selectedRoom.name}</p>
                        <p className="text-midnight-500 text-xs font-body">{selectedRoom.size_sqft ? `${selectedRoom.size_sqft} sq ft` : selectedRoom.size} · Up to {selectedRoom.capacity} guests</p>
                        <p className="text-gold-600 font-heading text-sm mt-1">{formatPrice(selectedRoom.base_price || selectedRoom.basePrice)}/night × {nights} nights</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 text-sm font-body mb-5">
                    <div className="bg-marble-50 rounded-lg p-3">
                      <p className="text-midnight-400 text-xs font-heading uppercase tracking-wider mb-0.5">Check-In</p>
                      <p className="text-midnight-800 font-medium">{booking.checkIn || "—"}</p>
                    </div>
                    <div className="bg-marble-50 rounded-lg p-3">
                      <p className="text-midnight-400 text-xs font-heading uppercase tracking-wider mb-0.5">Check-Out</p>
                      <p className="text-midnight-800 font-medium">{booking.checkOut || "—"}</p>
                    </div>
                    <div className="bg-marble-50 rounded-lg p-3">
                      <p className="text-midnight-400 text-xs font-heading uppercase tracking-wider mb-0.5">Guest</p>
                      <p className="text-midnight-800 font-medium">{booking.name || "—"}</p>
                    </div>
                    <div className="bg-marble-50 rounded-lg p-3">
                      <p className="text-midnight-400 text-xs font-heading uppercase tracking-wider mb-0.5">Guests</p>
                      <p className="text-midnight-800 font-medium">
                        {booking.adults} Adult{booking.adults > 1 ? "s" : ""}
                        {booking.children > 0 && `, ${booking.children} Child${booking.children > 1 ? "ren" : ""}`}
                      </p>
                    </div>
                  </div>

                  {booking.extras.length > 0 && (
                    <div className="mb-5">
                      <p className="text-xs font-heading text-midnight-400 uppercase tracking-wider mb-2">Add-On Services</p>
                      <div className="space-y-1.5">
                        {booking.extras.map((id) => {
                          const extra = EXTRAS.find((e) => e.id === id);
                          return extra ? (
                            <div key={id} className="flex justify-between text-sm font-body py-1">
                              <span className="text-midnight-600">{extra.name}</span>
                              <span className="text-midnight-800 font-medium">{formatPrice(extra.price)}</span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}

                  {booking.specialRequests && (
                    <div className="bg-gold-50 border border-gold-200 rounded-lg p-3 mb-5">
                      <p className="text-xs font-heading text-gold-700 uppercase tracking-wider mb-1">Special Requests</p>
                      <p className="text-sm font-body text-midnight-600">{booking.specialRequests}</p>
                    </div>
                  )}
                </div>

                {/* Payment */}
                <div className="bg-white rounded-2xl shadow-lg border border-marble-200 p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-semibold text-midnight-950 mb-6">Payment Details</h2>

                  <div className="bg-peacock-50 border border-peacock-200 rounded-xl p-4 mb-6 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-peacock-700 font-body">
                      <Shield className="w-4 h-4 text-peacock-500" />
                      You will complete payment in Razorpay&apos;s secure checkout.
                    </div>
                    <div className="flex items-center gap-2 text-sm text-peacock-700 font-body">
                      <Check className="w-4 h-4 text-peacock-500" />
                      Your payment details are entered directly with Razorpay and never stored here.
                    </div>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer mb-6">
                    <input type="checkbox" checked={booking.agreeTerms}
                      onChange={(e) => updateBooking("agreeTerms", e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-marble-300 text-gold-500 focus:ring-gold-400"
                    />
                    <span className="text-sm text-midnight-500 font-body">
                      I agree to the{" "}
                      <Link href="/terms" className="text-crimson-700 underline hover:text-crimson-600">Terms & Conditions</Link>,{" "}
                      <Link href="/cancellation" className="text-crimson-700 underline hover:text-crimson-600">Cancellation Policy</Link>, and{" "}
                      <Link href="/privacy" className="text-crimson-700 underline hover:text-crimson-600">Privacy Policy</Link>.
                    </span>
                  </label>

                  <Button variant="default" size="xl" className="w-full group relative overflow-hidden" disabled={!booking.agreeTerms || submitting}
                    onClick={async () => {
                      setSubmitting(true);
                      setSubmitError(null);
                      try {
                        let bookingRef = pendingBookingRef;
                        if (!bookingRef) {
                          const bookingResponse = await fetch("/api/bookings", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              room_id: selectedRoom.id,
                              check_in: booking.checkIn,
                              check_out: booking.checkOut,
                              guests: booking.adults + booking.children,
                              guest_name: booking.name,
                              guest_email: booking.email,
                              guest_phone: normalizePhoneNumber(booking.phone, booking.phoneCountryCode),
                              sms_opt_in: booking.smsOptIn,
                              special_requests: booking.specialRequests,
                              extras: booking.extras,
                              terms_accepted: booking.agreeTerms,
                            }),
                          });
                          const bookingData = await bookingResponse.json();
                          if (!bookingResponse.ok) throw new Error(bookingData.error || "Booking failed");
                          bookingRef = bookingData.booking_ref;
                          setPendingBookingRef(bookingRef);
                        }
                        const paymentResponse = await fetch("/api/payments/create-order", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ booking_ref: bookingRef }),
                        });
                        const paymentData = await paymentResponse.json();
                        if (paymentResponse.ok && paymentData.alreadyPaid) {
                          router.push(`/booking/success?booking_ref=${encodeURIComponent(paymentData.booking.reference)}`);
                          return;
                        }
                        if (!paymentResponse.ok || !paymentData.order?.id) {
                          throw new Error(paymentData.error || "Unable to start secure payment");
                        }
                        launchRazorpayCheckout({
                          ...paymentData,
                          onPayment: async (payment) => {
                            setSubmitting(true);
                            try {
                              const verification = await fetch("/api/payments/verify", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify(payment),
                              });
                              const result = await verification.json();
                              if (!verification.ok) throw new Error(result.error || "Payment verification failed");
                              router.push(`/booking/success?booking_ref=${encodeURIComponent(result.bookingRef)}`);
                            } catch (error) {
                              setSubmitError(error.message);
                              setSubmitting(false);
                            }
                          },
                          onDismiss: () => setSubmitting(false),
                          onFailure: (failure) => {
                            setSubmitError(failure.error?.description || "Payment was not completed. You can retry securely.");
                            setSubmitting(false);
                          },
                        });
                      } catch (err) {
                        setSubmitError(err.message);
                      } finally {
                        setSubmitting(false);
                      }
                    }}>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <CreditCard className="w-5 h-5 mr-2 relative z-10" />
                    <span className="relative z-10">{submitting ? "Processing..." : `Continue to Pay ${formatPrice(grandTotal)}`}</span>
                  </Button>
                  {submitError && (
                    <p className="text-crimson-600 text-sm font-body text-center mt-3">{submitError}</p>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-2">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)} className="group">
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform" />
                  Previous
                </Button>
              )}
              {step < 4 && (
                <Button variant="gold" onClick={() => setStep(step + 1)} className="ml-auto group"
                  disabled={(step === 1 && !step1Valid) || (step === 2 && !step2Valid)}>
                  {step === 3 ? "Review Booking" : "Next Step"}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              )}
            </div>
          </div>

          {/* ═══ Sidebar ═══ */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-28 space-y-5">
              {/* Booking Summary */}
              <div className="bg-white rounded-2xl shadow-xl border border-marble-200 p-6">
                <h3 className="font-heading text-lg font-semibold text-midnight-950 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-crimson-700/10 rounded-lg flex items-center justify-center">
                    <BedDouble className="w-4 h-4 text-crimson-700" />
                  </span>
                  Booking Summary
                </h3>

                {selectedRoom ? (
                  <>
                    <div className="bg-marble-50 rounded-xl p-4 mb-4">
                      <p className="font-heading font-semibold text-crimson-700 mb-1">{selectedRoom.name}</p>
                      <p className="text-midnight-500 text-xs font-body">{selectedRoom.size_sqft ? `${selectedRoom.size_sqft} sq ft` : selectedRoom.size} · Up to {selectedRoom.capacity} guests</p>
                      <p className="text-gold-600 font-heading text-sm mt-1">{formatPrice(selectedRoom.base_price || selectedRoom.basePrice)}/night</p>
                    </div>

                    {booking.checkIn && booking.checkOut && nights > 0 && (
                      <div className="space-y-2 mb-4 text-sm font-body">
                        <div className="flex justify-between">
                          <span className="text-midnight-400">Check-in</span>
                          <span className="text-midnight-800 font-medium">{booking.checkIn}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-midnight-400">Check-out</span>
                          <span className="text-midnight-800 font-medium">{booking.checkOut}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-midnight-400">Duration</span>
                          <span className="text-midnight-800 font-medium">{nights} night{nights > 1 ? "s" : ""}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-midnight-400">Guests</span>
                          <span className="text-midnight-800 font-medium">
                            {booking.adults} adult{booking.adults > 1 ? "s" : ""}
                            {booking.children > 0 && `, ${booking.children} child${booking.children > 1 ? "ren" : ""}`}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="border-t border-marble-200 pt-4 space-y-2 text-sm font-body">
                      <div className="flex justify-between">
                        <span className="text-midnight-400">Room ({nights} night{nights > 1 ? "s" : ""})</span>
                        <span className="text-midnight-800 font-medium">{formatPrice(roomTotal)}</span>
                      </div>

                      {booking.extras.length > 0 && (
                        <>
                          <p className="text-xs text-midnight-400 font-heading tracking-wider uppercase mt-3 pt-2 border-t border-dashed border-marble-200">
                            Add-Ons ({booking.extras.length})
                          </p>
                          {booking.extras.map((id) => {
                            const extra = EXTRAS.find((e) => e.id === id);
                            return extra ? (
                              <div key={id} className="flex justify-between text-xs">
                                <span className="text-midnight-500">{extra.name}</span>
                                <span className="text-midnight-800">{formatPrice(extra.price)}</span>
                              </div>
                            ) : null;
                          })}
                        </>
                      )}

                      <div className="flex justify-between text-xs pt-2 border-t border-dashed border-marble-200">
                        <span className="text-midnight-400">Taxes & Fees (18% GST)</span>
                        <span className="text-midnight-800">{formatPrice(taxes)}</span>
                      </div>

                      <div className="border-t-2 border-marble-200 pt-3 mt-3 flex justify-between items-center">
                        <span className="font-heading font-bold text-lg text-midnight-950">Total</span>
                        <span className="font-heading font-bold text-xl text-crimson-700">{formatPrice(grandTotal)}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-4xl mb-3">🏰</p>
                    <p className="text-midnight-500 font-body text-sm">Select a room to see pricing</p>
                    <p className="text-midnight-300 font-body text-xs mt-1">Choose from our 6 royal accommodations</p>
                  </div>
                )}
              </div>

              {/* Trust & Policies */}
              <div className="bg-white rounded-2xl border border-marble-200 p-5 space-y-3">
                <h4 className="font-heading text-sm font-semibold text-midnight-800 mb-2">Booking Guarantees</h4>
                {[
                  { icon: Check, text: "Best Price Guarantee", color: "text-peacock-500" },
                  { icon: Shield, text: "Free Cancellation up to 48 hrs", color: "text-peacock-500" },
                  { icon: Clock, text: "Instant Booking Confirmation", color: "text-peacock-500" },
                  { icon: Phone, text: "24/7 Guest Support", color: "text-peacock-500" },
                  { icon: Star, text: "Earn Loyalty Points on Every Stay", color: "text-gold-500" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-2.5 text-sm font-body text-midnight-600">
                      <Icon className={`w-4 h-4 ${item.color} flex-shrink-0`} />
                      {item.text}
                    </div>
                  );
                })}
              </div>

              {/* Need Help? */}
              <div className="bg-midnight-950 rounded-2xl p-5 text-center">
                <p className="text-gold-400 font-heading text-sm mb-1">Need Help Booking?</p>
                <p className="text-marble-400 font-body text-xs mb-3">Our concierge team is available 24/7</p>
                <a href="tel:+919876543210"
                  className="inline-flex items-center gap-2 text-marble-50 font-heading text-lg hover:text-gold-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
                <p className="text-marble-500 text-xs font-body mt-2">
                  or email{" "}
                  <a href="mailto:reservations@rajmahalgrand.com" className="text-gold-400 hover:underline">
                    reservations@rajmahalgrand.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="pt-36 pb-16 min-h-screen bg-marble-50">
        <div className="royal-container text-center">
          <div className="w-12 h-12 border-4 border-gold-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-midnight-500 font-body">Preparing your booking experience...</p>
        </div>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}
