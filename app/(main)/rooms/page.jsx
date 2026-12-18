"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Users, Baby, Minus, Plus, User, Heart, PartyPopper, ArrowRight, Crown, CheckCircle, AlertTriangle } from "lucide-react";
import Link from "next/link";
import RoomCard from "@/components/rooms/RoomCard";
import RoomFilters from "@/components/rooms/RoomFilters";
import { useRooms } from "@/hooks/useRooms";
import { groupRoomsByType } from "@/lib/room-utils";

function RoomsContent() {
  const searchParams = useSearchParams();
  const moreGuests = searchParams.get("moreGuests") === "true";
  const queryAdults = searchParams.get("adults");
  const queryChildren = searchParams.get("children");
  const queryGuests = searchParams.get("guests");
  const queryCheckIn = searchParams.get("checkIn");
  const queryCheckOut = searchParams.get("checkOut");

  const initialAdults = queryAdults ? parseInt(queryAdults) : moreGuests ? 7 : queryGuests ? parseInt(queryGuests) : 0;
  const initialChildren = queryChildren ? parseInt(queryChildren) : 0;

  const { rooms, loading, error } = useRooms();
  const [activeType, setActiveType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);

  const totalGuests = adults + children;

  const filteredRooms = useMemo(() => {
    let result = [...rooms];

    if (activeType !== "all") {
      result = result.filter((r) => r.type === activeType || r.slug === activeType);
    }

    if (priceRange === "under-25k") {
      result = result.filter((r) => r.base_price < 25000);
    } else if (priceRange === "25k-50k") {
      result = result.filter((r) => r.base_price >= 25000 && r.base_price <= 50000);
    } else if (priceRange === "50k-100k") {
      result = result.filter((r) => r.base_price > 50000 && r.base_price <= 100000);
    } else if (priceRange === "100k-plus") {
      result = result.filter((r) => r.base_price > 100000);
    }

    if (adults > 0) {
      result = result.filter((r) => r.capacity >= adults);
    }

    return groupRoomsByType(result);
  }, [rooms, activeType, priceRange, adults]);

  return (
    <div className="pt-28 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Royal Accommodations ✦
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4 whitespace-nowrap">
            Rooms &amp; Suites
          </h1>
          <div className="royal-divider mb-6" />
          <p className="font-body text-midnight-500 text-lg max-w-3xl mx-auto">
            From majestic suites to serene courtyard rooms — every space is a masterpiece of Indian royal design.
          </p>
        </div>

        {/* Guest Selection — Adults & Children */}
        {(moreGuests || totalGuests > 0) && (
          <div className="mb-8 bg-gold-50 border border-gold-200 rounded-xl p-5">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-gold-700" />
              </div>
              <div>
                <h3 className="font-heading text-sm text-midnight-800 tracking-wide">
                  Guest Selection
                </h3>
                <p className="text-xs text-midnight-500 font-body">
                  {moreGuests
                    ? "Select the exact number of adults and children for your stay"
                    : "Adjust the guest count to refine available rooms"}
                </p>
              </div>
              {totalGuests > 0 && (
                <button
                  onClick={() => { setAdults(0); setChildren(0); }}
                  className="ml-auto text-xs text-midnight-400 hover:text-crimson-600 font-body underline transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Adults & Children Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Adults */}
              <div className="flex items-center justify-between bg-white border border-gold-200/60 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-crimson-50 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-crimson-600" />
                  </div>
                  <div>
                    <p className="font-heading text-sm text-midnight-800 tracking-wide">Adults</p>
                    <p className="text-[11px] text-midnight-400 font-body">Age 13+</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-8 h-8 rounded-full border border-gold-300 bg-white flex items-center justify-center text-gold-700 hover:bg-gold-100 transition-colors disabled:opacity-30"
                    disabled={adults <= 1}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-heading text-lg text-crimson-700">{adults}</span>
                  <button
                    onClick={() => setAdults(Math.min(20, adults + 1))}
                    className="w-8 h-8 rounded-full border border-gold-300 bg-white flex items-center justify-center text-gold-700 hover:bg-gold-100 transition-colors disabled:opacity-30"
                    disabled={adults >= 20}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center justify-between bg-white border border-gold-200/60 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-saffron-50 rounded-full flex items-center justify-center">
                    <Baby className="w-4 h-4 text-saffron-600" />
                  </div>
                  <div>
                    <p className="font-heading text-sm text-midnight-800 tracking-wide">Children</p>
                    <p className="text-[11px] text-midnight-400 font-body">Age 0–12 · <span className="text-green-600 font-semibold">Stay FREE</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-8 h-8 rounded-full border border-gold-300 bg-white flex items-center justify-center text-gold-700 hover:bg-gold-100 transition-colors disabled:opacity-30"
                    disabled={children <= 0}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-heading text-lg text-crimson-700">{children}</span>
                  <button
                    onClick={() => setChildren(Math.min(20, children + 1))}
                    className="w-8 h-8 rounded-full border border-gold-300 bg-white flex items-center justify-center text-gold-700 hover:bg-gold-100 transition-colors disabled:opacity-30"
                    disabled={children >= 20}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Summary row */}
            <div className="mt-4 pt-3 border-t border-gold-200 flex flex-wrap items-center gap-4 text-xs text-midnight-500 font-body">
              {queryCheckIn && queryCheckOut && (
                <span>📅 {queryCheckIn} → {queryCheckOut}</span>
              )}
              <span>🧑 {adults} {adults === 1 ? "Adult" : "Adults"}</span>
              <span>👶 {children} {children === 1 ? "Child" : "Children"} <span className="text-green-600">(Free)</span></span>
              <span className="text-crimson-600 font-semibold">Room capacity based on: {adults} {adults === 1 ? "Adult" : "Adults"}</span>
            </div>
          </div>
        )}

        {/* Royal Group Packages Banner — shown when 7+ guests */}
        {totalGuests >= 7 && (
          <div className="mb-8 bg-gradient-to-r from-crimson-50 via-gold-50 to-crimson-50 border border-gold-300 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <Crown className="w-6 h-6 text-gold-700" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-midnight-800 tracking-wide">
                  Royal Group Booking Packages
                </h3>
                <p className="font-body text-sm text-midnight-500">
                  Hosting {totalGuests} guests? Explore our curated experiences designed for larger parties.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <Link
                href="/couples"
                className="group flex items-center gap-3 bg-white hover:bg-rose-50 border border-gold-200 hover:border-rose-300 rounded-xl px-4 py-3 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-4 h-4 text-rose-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm text-midnight-800 tracking-wide">Couples & Romance</p>
                  <p className="font-body text-[11px] text-midnight-400">Honeymoons & anniversaries</p>
                </div>
                <ArrowRight className="w-4 h-4 text-midnight-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
              </Link>

              <Link
                href="/family"
                className="group flex items-center gap-3 bg-white hover:bg-peacock-50 border border-gold-200 hover:border-peacock-300 rounded-xl px-4 py-3 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full bg-peacock-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-peacock-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm text-midnight-800 tracking-wide">Family Holidays</p>
                  <p className="font-body text-[11px] text-midnight-400">Palace fun for the whole family</p>
                </div>
                <ArrowRight className="w-4 h-4 text-midnight-300 group-hover:text-peacock-500 group-hover:translate-x-1 transition-all" />
              </Link>

              <Link
                href="/events"
                className="group flex items-center gap-3 bg-white hover:bg-saffron-50 border border-gold-200 hover:border-saffron-300 rounded-xl px-4 py-3 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full bg-saffron-100 flex items-center justify-center flex-shrink-0">
                  <PartyPopper className="w-4 h-4 text-saffron-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm text-midnight-800 tracking-wide">Events & Celebrations</p>
                  <p className="font-body text-[11px] text-midnight-400">Weddings, galas & grand milestones</p>
                </div>
                <ArrowRight className="w-4 h-4 text-midnight-300 group-hover:text-saffron-500 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>

            <p className="text-center font-body text-xs text-midnight-400">
              ✦ All rooms below accommodate {adults} {adults === 1 ? "adult" : "adults"}. Children stay free! Scroll down to explore. ✦
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-4" />
            <p className="font-body text-midnight-500">Loading royal accommodations...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12 mb-8 bg-crimson-50 border border-crimson-200 rounded-xl">
            <p className="text-crimson-700 font-heading">Unable to load rooms</p>
            <p className="text-midnight-500 font-body text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Filters */}
        {!loading && <RoomFilters
          activeType={activeType}
          setActiveType={setActiveType}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />}

        {/* Results Count */}
        {!loading && (
        <>
        <p className="text-midnight-500 font-body text-sm mb-6">
          Showing <span className="font-semibold text-midnight-800">{filteredRooms.length}</span> room type{filteredRooms.length !== 1 ? "s" : ""}
          {adults > 0 && (
            <span>
              {" "}for{" "}
              <span className="font-semibold text-crimson-700">
                {adults} {adults === 1 ? "adult" : "adults"}
                {children > 0 && <>, {children} {children === 1 ? "child" : "children"} <span className="text-green-600">(free)</span></>}
              </span>
            </span>
          )}
        </p>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => {
            const capacity = room.capacity || 2;
            const hasGuestFilter = adults > 0;
            const extraSpace = capacity - adults;
            // Determine availability tier
            let availTag = null;
            if (hasGuestFilter) {
              if (extraSpace >= 4) {
                availTag = { label: "Spacious — Plenty of room", color: "bg-green-100 text-green-700 border-green-300", icon: "✅" };
              } else if (extraSpace >= 1) {
                availTag = { label: `Fits ${adults} adults (max ${capacity})`, color: "bg-emerald-50 text-emerald-700 border-emerald-300", icon: "👍" };
              } else if (extraSpace === 0) {
                availTag = { label: "Exact fit for adults", color: "bg-amber-50 text-amber-700 border-amber-300", icon: "⚡" };
              }
            }

            return (
              <div key={room.typeSlug || room.id} className="relative">
                {availTag && (
                  <div className={`absolute -top-3 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-heading tracking-wide border ${availTag.color} shadow-sm`}>
                    <span>{availTag.icon}</span> {availTag.label}
                  </div>
                )}
                <RoomCard room={room} />
              </div>
            );
          })}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🏰</p>
            <h3 className="font-heading text-xl text-midnight-700 mb-2">No rooms match your filters</h3>
            <p className="text-midnight-500 font-body mb-4">
              {adults > 10
                ? `For ${adults} adults, consider our group packages or contact us for a custom arrangement. Children stay free!`
                : "Try adjusting your filters or guest count to see more rooms."}
            </p>
            {adults > 10 && (
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                <Link href="/events" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-100 hover:bg-gold-200 text-gold-800 rounded-full font-heading text-sm tracking-wide transition-colors">
                  <PartyPopper className="w-4 h-4" /> Events & Celebrations
                </Link>
                <Link href="/family" className="inline-flex items-center gap-2 px-5 py-2.5 bg-peacock-50 hover:bg-peacock-100 text-peacock-700 rounded-full font-heading text-sm tracking-wide transition-colors">
                  <Users className="w-4 h-4" /> Family Packages
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-crimson-50 hover:bg-crimson-100 text-crimson-700 rounded-full font-heading text-sm tracking-wide transition-colors">
                  Contact Concierge
                </Link>
              </div>
            )}
          </div>
        )}
        </>
        )}
      </div>

      {/* Royal Bookings Section */}
      <div className="bg-white border-t border-marble-200 mt-16">
        <div className="royal-container py-16">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
              ✦ Curated Experiences ✦
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-4">
              Royal Bookings
            </h2>
            <div className="royal-divider mb-4" />
            <p className="font-body text-midnight-500 text-lg max-w-2xl mx-auto">
              Beyond rooms — explore handcrafted packages for couples, families, and grand celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Couples */}
            <Link href="/couples" className="group block">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-midnight-950/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-5 h-5 text-rose-400" />
                    <h3 className="font-heading text-lg text-marble-50 tracking-wide">Couples & Love Memories</h3>
                  </div>
                  <p className="font-body text-marble-300 text-sm mb-3">Romantic escapes, honeymoons & anniversaries</p>
                  <span className="inline-flex items-center gap-1 text-gold-400 font-heading text-xs tracking-wider uppercase group-hover:gap-2 transition-all">
                    Explore Packages <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Family */}
            <Link href="/family" className="group block">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=800&q=80')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-midnight-950/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-peacock-400" />
                    <h3 className="font-heading text-lg text-marble-50 tracking-wide">Family Holidays</h3>
                  </div>
                  <p className="font-body text-marble-300 text-sm mb-3">Palace adventures for the whole family</p>
                  <span className="inline-flex items-center gap-1 text-gold-400 font-heading text-xs tracking-wider uppercase group-hover:gap-2 transition-all">
                    Explore Packages <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Events */}
            <Link href="/events" className="group block">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-midnight-950/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <PartyPopper className="w-5 h-5 text-saffron-400" />
                    <h3 className="font-heading text-lg text-marble-50 tracking-wide">Events & Celebrations</h3>
                  </div>
                  <p className="font-body text-marble-300 text-sm mb-3">Weddings, corporate galas & grand milestones</p>
                  <span className="inline-flex items-center gap-1 text-gold-400 font-heading text-xs tracking-wider uppercase group-hover:gap-2 transition-all">
                    Explore Packages <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RoomsPage() {
  return (
    <Suspense fallback={
      <div className="pt-28 pb-16 bg-marble-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-4" />
          <p className="font-body text-midnight-500">Loading...</p>
        </div>
      </div>
    }>
      <RoomsContent />
    </Suspense>
  );
}