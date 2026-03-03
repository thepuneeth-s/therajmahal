"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Calendar, Users, ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";

export default function HeroSection() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [wantMore, setWantMore] = useState(false);

  const handleCheckAvailability = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (wantMore) {
      params.set("moreGuests", "true");
    } else {
      params.set("adults", guests.toString());
      params.set("children", "0");
    }
    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/80 via-midnight-950/60 to-midnight-950/90" />
        {/* Decorative Patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23D4AF37' fill-opacity='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 royal-container text-center py-32">
        {/* Crown Emblem */}
        <div className="mb-6 animate-float">
          <span className="text-7xl">🏰</span>
        </div>

        {/* Hotel Name */}
        <div className="mb-3">
          <span className="text-gold-400 font-heading text-sm tracking-[0.5em] uppercase">
            ✦ Welcome to ✦
          </span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-marble-50 mb-4 tracking-wider leading-tight">
          <span className="block">THE</span>
          <span className="block text-gold-400 text-shadow-gold mb-2">RAJMAHAL</span>
          <span className="block text-4xl md:text-5xl lg:text-6xl text-marble-200 mt-2">GRAND HOTELS</span>
        </h1>

        {/* Gold Divider */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="w-16 h-px bg-gold-400/50" />
          <div className="w-2 h-2 bg-gold-400 rotate-45" />
          <div className="w-16 h-px bg-gold-400/50" />
        </div>

        {/* Tagline */}
        <p className="font-script text-3xl md:text-4xl text-gold-300 mb-4 text-shadow-gold">
          Where Every Guest Is Maharaja
        </p>

        <p className="font-body text-marble-300 text-lg md:text-xl max-w-2xl mx-auto mb-12">
          Experience the grandeur of Indian royalty. Step into a palace of extraordinary hospitality,
          where ancient traditions meet modern luxury.
        </p>

        {/* Booking Bar */}
        <div className="bg-white/10 backdrop-blur-lg border border-gold-400/20 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Check In */}
            <div className="text-left">
              <label className="text-gold-400 text-xs font-heading tracking-wider uppercase block mb-2">
                Check In
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-white/10 border border-marble-300/30 rounded-lg pl-10 pr-4 py-3 text-marble-50 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="text-left">
              <label className="text-gold-400 text-xs font-heading tracking-wider uppercase block mb-2">
                Check Out
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-white/10 border border-marble-300/30 rounded-lg pl-10 pr-4 py-3 text-marble-50 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="text-left">
              <label className="text-gold-400 text-xs font-heading tracking-wider uppercase block mb-2">
                Guests
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400" />
                <select
                  value={wantMore ? "more" : guests}
                  onChange={(e) => {
                    if (e.target.value === "more") {
                      setWantMore(true);
                    } else {
                      setWantMore(false);
                      setGuests(Number(e.target.value));
                    }
                  }}
                  className="w-full bg-white/10 border border-marble-300/30 rounded-lg pl-10 pr-4 py-3 text-marble-50 font-body appearance-none focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n} className="text-midnight-950">
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                  <option value="more" className="text-midnight-950">7+ Guests</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400 pointer-events-none" />
              </div>
            </div>

            {/* Search Button */}
            <div>
              <Button variant="gold" size="lg" className="w-full h-[50px]" onClick={handleCheckAvailability}>
                <Search className="w-5 h-5 mr-2" />
                Check Availability
              </Button>
            </div>
          </div>

          {/* Hint text shown below the bar when 7+ selected */}
          {wantMore && (
            <p className="text-gold-300/80 text-xs mt-3 font-body text-center">
              ✦ You&apos;ll select the exact number of guests on the availability page ✦
            </p>
          )}
        </div>

        {/* Availability Tag */}
        <div className="mt-6 inline-flex items-center gap-2 bg-peacock-500/20 border border-peacock-500/30 rounded-full px-5 py-2.5">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-300 text-sm font-body">Exclusive royal suites await — Book your palace experience today</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce flex flex-col items-center gap-1">
        <span className="text-gold-400/70 text-xl">⚜️</span>
        <ChevronDown className="w-5 h-5 text-gold-400/60" />
      </div>
    </section>
  );
}
