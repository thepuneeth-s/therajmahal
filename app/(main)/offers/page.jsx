"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays, Crown, Gift, Users, Sparkles, ArrowRight, Clock,
  Heart, PartyPopper, Gem, BriefcaseBusiness, Leaf, ChevronDown,
  Check, Ticket,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

/* Format price in Indian numbering (e.g. 15,00,000) — consistent on server & client */
function formatINR(num) {
  const str = num.toString();
  if (str.length <= 3) return str;
  const last3 = str.slice(-3);
  const rest = str.slice(0, -3);
  const formatted = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return formatted + "," + last3;
}

function formatOfferDate(value) {
  if (!value) return "Ask for dates";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.valueOf())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const OFFER_CATEGORIES = [
  { id: "all", label: "All Offers", icon: Sparkles },
  { id: "romance", label: "Romance", icon: Heart },
  { id: "weddings", label: "Weddings", icon: Gem },
  { id: "family", label: "Family", icon: Users },
  { id: "festivals", label: "Festivals", icon: PartyPopper },
  { id: "wellness", label: "Wellness", icon: Leaf },
  { id: "business", label: "Business and Stay", icon: BriefcaseBusiness },
];

const TAG_COLORS = {
  "Most Popular": "bg-crimson-700 text-marble-50",
  "Hot Deal": "bg-saffron-500 text-midnight-900",
  "New": "bg-peacock-700 text-marble-50",
  "Best Value": "bg-gold-500 text-midnight-900",
  "Trending": "bg-purple-600 text-marble-50",
  "Exclusive": "bg-midnight-800 text-gold-400",
  "Festival Special": "bg-rose-600 text-marble-50",
  "Seasonal": "bg-sky-600 text-marble-50",
  "Premium": "bg-violet-700 text-marble-50",
  "Limited": "bg-amber-600 text-midnight-900",
  "Popular": "bg-crimson-600 text-marble-50",
  "Corporate": "bg-slate-700 text-marble-50",
};

export default function OffersPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAllOffers, setShowAllOffers] = useState(false);
  const [offers, setOffers] = useState([]);
  const [offersLoading, setOffersLoading] = useState(true);
  const [offersError, setOffersError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadOffers() {
      setOffersLoading(true);
      setOffersError("");
      try {
        const response = await fetch("/api/offers");
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load packages");
        if (!Array.isArray(data)) throw new Error("Offer data has an unexpected format");
        if (active) setOffers(data);
      } catch (error) {
        if (active) setOffersError(error.message);
      } finally {
        if (active) setOffersLoading(false);
      }
    }

    loadOffers();
    return () => { active = false; };
  }, [reloadKey]);

  const filtered = activeCategory === "all"
    ? offers
    : offers.filter((o) => o.category === activeCategory);

  /* Show 8 initially, then all */
  const displayed = showAllOffers ? filtered : filtered.slice(0, 8);
  const hasMore = filtered.length > 8 && !showAllOffers;

  /* Featured offer = first one with featured flag in the active selection */
  const featuredOffer = filtered.find((o) => o.featured) || filtered[0];

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">Royal Privileges</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Special Offers & Packages</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            Browse our packages across romance, weddings, family stays, festivals, wellness, and business travel — each designed for memorable moments at The Rajmahal Grand.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-marble-200 shadow-sm">
        <div className="royal-container py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {OFFER_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const count = cat.id === "all" ? offers.length : offers.filter((o) => o.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setShowAllOffers(false); }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-heading whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    activeCategory === cat.id
                      ? "bg-crimson-700 text-marble-50 shadow-lg shadow-crimson-700/20"
                      : "bg-marble-100 text-marble-600 hover:bg-marble-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat.id
                      ? "bg-marble-50/20 text-marble-50"
                      : "bg-marble-200 text-marble-500"
                  }`}>
                    {offersLoading ? "…" : count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Offer Banner */}
      {featuredOffer && (
        <section className="royal-container pt-12 pb-4">
          <div className="relative rounded-2xl overflow-hidden group">
            <div className="absolute inset-0">
              <img
                src={featuredOffer.image}
                alt={featuredOffer.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight-950/90 via-midnight-950/70 to-midnight-950/30" />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 p-8 sm:p-10 lg:p-14">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-gold-400 text-midnight-900 text-xs font-heading flex items-center gap-1">
                    <Crown className="w-3 h-3" /> Featured Offer
                  </span>
                  <span className="px-3 py-1 rounded-full bg-crimson-600 text-marble-50 text-xs font-heading">
                    {featuredOffer.discount}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-marble-50 mb-2">{featuredOffer.title}</h2>
                <p className="text-marble-300 font-body text-base mb-5">{featuredOffer.subtitle}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {featuredOffer.includes.slice(0, 4).map((item) => (
                    <span key={item} className="flex items-center gap-1.5 text-marble-200 text-xs font-body bg-marble-50/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <Check className="w-3 h-3 text-gold-400" />
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <div>
                    {featuredOffer.priceLabel ? (
                      <span className="text-2xl font-display text-gold-400">{featuredOffer.priceLabel}</span>
                    ) : (
                      <>
                        <span className="text-marble-400 line-through text-sm font-body">₹{formatINR(featuredOffer.originalPrice)}</span>
                        <span className="text-3xl font-display text-gold-400 ml-2">₹{formatINR(featuredOffer.price)}</span>
                      </>
                    )}
                  </div>
                  <Link href={`/contact?package=${encodeURIComponent(featuredOffer.id)}`}>
                    <button className="group/btn flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-midnight-900 px-6 py-3 rounded-full font-heading text-sm transition-all hover:shadow-lg hover:shadow-gold-400/30 hover:scale-105 active:scale-95">
                      {featuredOffer.isEnquiry ? "Request a Quote" : "Enquire About Package"}
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:flex flex-col items-center gap-3 text-center bg-midnight-950/50 backdrop-blur-sm rounded-xl px-6 py-5 border border-marble-50/10">
                <Clock className="w-5 h-5 text-gold-400" />
                <p className="text-marble-50 font-heading text-sm">{featuredOffer.duration}</p>
                <p className="text-marble-400 text-xs font-body">Valid until {formatOfferDate(featuredOffer.validUntil)}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Offers Grid */}
      <section className="royal-container py-12">
        {offersLoading ? (
          <p className="py-16 text-center text-marble-500 font-body" role="status">Loading packages…</p>
        ) : offersError ? (
          <div className="py-16 text-center" role="alert">
            <p className="text-crimson-700 font-heading text-lg">We couldn&apos;t load packages</p>
            <p className="mt-2 text-marble-500 font-body text-sm">{offersError}</p>
            <button
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-5 rounded-full bg-crimson-700 px-5 py-2 text-sm font-heading text-white"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayed.map((offer) => (
            <Card key={offer.id} className="border-marble-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:border-gold-300/50 flex flex-col">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/50 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-heading ${TAG_COLORS[offer.tag] || "bg-crimson-700 text-marble-50"}`}>
                    {offer.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-gold-400/90 backdrop-blur-sm text-midnight-900 text-[10px] font-heading font-bold">
                    {offer.discount}
                  </span>
                </div>
                {/* Duration badge at bottom of image */}
                <div className="absolute bottom-3 left-3">
                  <span className="flex items-center gap-1 bg-midnight-950/60 backdrop-blur-sm text-marble-50 text-[10px] font-body rounded-full px-2.5 py-1">
                    <Clock className="w-3 h-3" /> {offer.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-lg text-midnight-900 mb-0.5 group-hover:text-crimson-700 transition-colors">{offer.title}</h3>
                <p className="text-marble-500 text-xs font-body mb-4">{offer.subtitle}</p>

                {/* Includes */}
                <div className="grid grid-cols-1 gap-1.5 mb-5 flex-1">
                  {offer.includes.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs font-body text-midnight-700">
                      <Check className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-marble-200 mt-auto">
                  <div>
                    {offer.priceLabel ? (
                      <span className="text-lg font-display text-crimson-700">{offer.priceLabel}</span>
                    ) : (
                      <>
                        <span className="text-marble-400 line-through text-xs font-body">₹{formatINR(offer.originalPrice)}</span>
                        <div>
                          <span className="text-xl font-display text-crimson-700">₹{formatINR(offer.price)}</span>
                          <span className="text-marble-500 text-[10px] font-body ml-1">/ package</span>
                        </div>
                      </>
                    )}
                  </div>
                  <Link href={`/contact?package=${encodeURIComponent(offer.id)}`}>
                    <button className="flex items-center gap-1.5 bg-midnight-900 hover:bg-crimson-700 text-marble-50 px-4 py-2.5 rounded-lg font-heading text-xs transition-all hover:shadow-lg hover:scale-105 active:scale-95">
                      {offer.isEnquiry ? "Request a Quote" : "Enquire"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </Link>
                </div>

                {/* Valid until */}
                <p className="text-marble-400 text-[10px] font-body mt-2 flex items-center gap-1">
                  <CalendarDays className="w-3 h-3" /> Valid until {formatOfferDate(offer.validUntil)}
                </p>
              </CardContent>
            </Card>
          ))}
          </div>
        )}

        {/* Show More */}
        {!offersLoading && !offersError && hasMore && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAllOffers(true)}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-crimson-700 text-crimson-700 font-heading text-sm hover:bg-crimson-700 hover:text-marble-50 transition-all duration-300 hover:shadow-lg"
            >
              Show All {filtered.length} Offers
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* No Results */}
        {!offersLoading && !offersError && filtered.length === 0 && (
          <div className="text-center py-16">
            <Gift className="w-12 h-12 text-marble-300 mx-auto mb-4" />
            <p className="text-marble-500 font-heading text-lg">No offers in this category yet</p>
            <p className="text-marble-400 text-sm font-body mt-1">Check back soon or explore other categories</p>
          </div>
        )}
      </section>

      {/* Quick Stats */}
      <section className="bg-midnight-950 py-12">
        <div className="royal-container">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
            { value: offers.length, label: "Exclusive Packages", icon: Gift },
            { value: "40%", label: "Maximum Savings", icon: Ticket },
            { value: OFFER_CATEGORIES.length - 1, label: "Categories", icon: Sparkles },
          ].map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div key={stat.label} className="group">
                  <StatIcon className="w-6 h-6 text-gold-400/60 mx-auto mb-2 group-hover:text-gold-400 transition-colors" />
                  <p className="font-display text-3xl text-gold-400 mb-1">{stat.value}</p>
                  <p className="text-marble-400 text-sm font-body">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-crimson-800 via-crimson-900 to-midnight-950 py-16 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold-400/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-crimson-400/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <div className="royal-container text-center relative z-10">
          <p className="text-gold-400/80 font-heading text-xs sm:text-sm uppercase tracking-[0.3em] mb-3">Can&apos;t find what you need?</p>
          <h2 className="font-display text-3xl sm:text-4xl text-marble-50 mb-3">Create Your Bespoke Package</h2>
          <p className="text-marble-300/90 font-body max-w-lg mx-auto mb-8 text-sm sm:text-base leading-relaxed">
            Our concierge team will craft a custom experience tailored to your vision, schedule, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading text-sm tracking-wide bg-gold-400 text-midnight-900 hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all duration-300">
                Speak to Concierge
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/rooms">
              <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading text-sm tracking-wide border-2 border-marble-50/30 text-marble-50 hover:bg-marble-50/10 hover:border-marble-50/50 transition-all duration-300">
                Browse All Rooms
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Terms Note */}
      <section className="bg-marble-100 py-10">
        <div className="royal-container text-center">
          <p className="text-marble-500 font-body text-xs max-w-2xl mx-auto leading-relaxed">
            * All prices are per package inclusive of taxes. Subject to availability. Blackout dates may apply during peak festival seasons.
            Packages can be customized — contact our reservations team for bespoke arrangements. Wedding packages require a minimum 3-month advance booking. Corporate rates available for groups of 10+.
          </p>
        </div>
      </section>
    </div>
  );
}
