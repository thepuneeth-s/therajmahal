"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Users, ChevronDown, ChevronLeft, ChevronRight, Crown, Heart, PartyPopper, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

const HERO_IMAGES = [
  { src: "/assets/roayl2.avif", alt: "Royal heritage" },
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80", alt: "Hotel exterior" },
  { src: "/assets/royal.avif", alt: "Royal palace view" },
  { src: "/assets/royal3.avif", alt: "Royal architecture" },
  { src: "/assets/royal4.avif", alt: "Royal grandeur" },
];

export default function HeroSection() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [wantMore, setWantMore] = useState(false);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("right"); // "right" = next, "left" = prev
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback((index, dir) => {
    if (animating || index === current) return;
    setDirection(dir);
    setAnimating(true);
    setCurrent(index);
    // Animation completes via CSS transition (1s)
    setTimeout(() => setAnimating(false), 1000);
  }, [animating, current]);

  const goNext = useCallback(() => {
    goTo((current + 1) % HERO_IMAGES.length, "right");
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + HERO_IMAGES.length) % HERO_IMAGES.length, "left");
  }, [current, goTo]);

  // Auto-advance every 5s
  useEffect(() => {
    timerRef.current = setInterval(goNext, 5000);
    return () => clearInterval(timerRef.current);
  }, [goNext]);

  // Reset timer on manual navigation
  const handleManual = useCallback((index, dir) => {
    clearInterval(timerRef.current);
    goTo(index, dir);
    timerRef.current = setInterval(goNext, 5000);
  }, [goTo, goNext]);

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
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((img, i) => {
          let translateClass = "";
          if (i === current) {
            translateClass = "translate-x-0 opacity-100 z-[2]";
          } else if (animating) {
            if (direction === "right") {
              translateClass = i === (current - 1 + HERO_IMAGES.length) % HERO_IMAGES.length
                ? "-translate-x-full opacity-0 z-[1]"
                : "translate-x-full opacity-0 z-[1]";
            } else {
              translateClass = i === (current + 1) % HERO_IMAGES.length
                ? "translate-x-full opacity-0 z-[1]"
                : "-translate-x-full opacity-0 z-[1]";
            }
          } else {
            translateClass = "translate-x-full opacity-0 z-[1]";
          }

          return (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${translateClass}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority={i === 0}
                quality={90}
              />
            </div>
          );
        })}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/80 via-midnight-950/60 to-midnight-950/90 z-[3]" />

        {/* Decorative Patterns */}
        <div className="absolute inset-0 opacity-5 z-[3]">
          <div className="absolute top-0 left-0 w-full h-full bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23D4AF37' fill-opacity='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }} />
        </div>
      </div>

      {/* Arrow Buttons */}
      <button
        onClick={() => handleManual((current - 1 + HERO_IMAGES.length) % HERO_IMAGES.length, "left")}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 group"
        aria-label="Previous slide"
      >
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-midnight-950/30 backdrop-blur-md border border-marble-50/20 flex items-center justify-center group-hover:bg-midnight-950/50 group-hover:border-gold-400/40 group-hover:scale-110 transition-all duration-300">
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-marble-50/80 group-hover:text-gold-400 transition-colors" />
        </div>
      </button>
      <button
        onClick={() => handleManual((current + 1) % HERO_IMAGES.length, "right")}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 group"
        aria-label="Next slide"
      >
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-midnight-950/30 backdrop-blur-md border border-marble-50/20 flex items-center justify-center group-hover:bg-midnight-950/50 group-hover:border-gold-400/40 group-hover:scale-110 transition-all duration-300">
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-marble-50/80 group-hover:text-gold-400 transition-colors" />
        </div>
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => handleManual(i, i > current ? "right" : "left")}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? "w-9 h-2.5 bg-gold-400 shadow-lg shadow-gold-400/30"
                : "w-2.5 h-2.5 bg-marble-50/30 hover:bg-marble-50/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 royal-container text-center py-32">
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

        {/* Royal Bookings Package — shown when 7+ guests selected */}
        {wantMore && (
          <div className="mt-6 max-w-4xl mx-auto animate-fade-in">
            <div className="bg-gradient-to-r from-gold-400/20 via-gold-300/15 to-gold-400/20 backdrop-blur-lg border border-gold-400/40 rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Crown className="w-5 h-5 text-gold-400" />
                <h3 className="font-heading text-lg text-marble-50 tracking-wider uppercase">
                  Royal Group Packages
                </h3>
                <Crown className="w-5 h-5 text-gold-400" />
              </div>
              <p className="font-body text-marble-300 text-sm text-center mb-5 max-w-xl mx-auto">
                Planning a grand gathering? Our palace can host up to 20 guests with bespoke packages for every occasion.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Couples */}
                <Link
                  href="/couples"
                  className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-marble-50/10 hover:border-rose-400/40 rounded-xl px-4 py-3 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-rose-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-sm text-marble-50 tracking-wide">Couples & Romance</p>
                    <p className="font-body text-[11px] text-marble-400">Honeymoons & anniversaries</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-marble-400 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                </Link>

                {/* Family */}
                <Link
                  href="/family"
                  className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-marble-50/10 hover:border-peacock-400/40 rounded-xl px-4 py-3 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-peacock-500/20 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-peacock-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-sm text-marble-50 tracking-wide">Family Holidays</p>
                    <p className="font-body text-[11px] text-marble-400">Palace fun for all ages</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-marble-400 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                </Link>

                {/* Events */}
                <Link
                  href="/events"
                  className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-marble-50/10 hover:border-saffron-400/40 rounded-xl px-4 py-3 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-saffron-500/20 flex items-center justify-center flex-shrink-0">
                    <PartyPopper className="w-5 h-5 text-saffron-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-sm text-marble-50 tracking-wide">Events & Celebrations</p>
                    <p className="font-body text-[11px] text-marble-400">Weddings, galas & more</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-marble-400 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                </Link>
              </div>

              <div className="mt-4 text-center">
                <Button variant="gold" size="lg" className="h-[46px]" onClick={handleCheckAvailability}>
                  <Search className="w-4 h-4 mr-2" />
                  View All Available Rooms (Up to 20 Guests)
                </Button>
              </div>
            </div>
          </div>
        )}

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
