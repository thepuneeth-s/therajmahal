"use client";

import Link from "next/link";
import { Clock, ArrowRight, Sparkles, Heart, Plane, Cake } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { FadeIn, ScaleIn } from "../ui/ScrollAnimations";

const offers = [
  {
    id: 1,
    title: "Royal Honeymoon Escape",
    description: "7 nights in the Throne Terrace Suite with private candle-lit dinner at Akaash Terrace, couple spa at Sukoon Mahal, and horse carriage experience.",
    discount: "30% OFF",
    price: "₹3,15,000",
    originalPrice: "₹4,50,000",
    icon: Heart,
    color: "from-crimson-700 to-crimson-600",
    badge: "Most Popular",
    validUntil: "March 2026",
  },
  {
    id: 2,
    title: "Weekend Heritage Package",
    description: "2 nights in Royal Heritage Room, breakfast buffet at Darbaar, guided palace tour, and complimentary airport transfer.",
    discount: "20% OFF",
    price: "₹72,000",
    originalPrice: "₹90,000",
    icon: Sparkles,
    color: "from-gold-500 to-gold-400",
    badge: "Best Value",
    validUntil: "April 2026",
  },
  {
    id: 3,
    title: "Celebrate at Rajmahal",
    description: "Birthday or Anniversary? Grand Deluxe Room, personalized cake, room decoration, Royal Thali dinner and complimentary Souvenirs.",
    discount: "15% OFF",
    price: "₹38,250",
    originalPrice: "₹45,000",
    icon: Cake,
    color: "from-peacock-500 to-peacock-400",
    badge: "Special",
    validUntil: "May 2026",
  },
];

export default function OffersSection() {
  return (
    <section className="royal-section bg-gradient-to-b from-marble-50 to-marble-100">
      <div className="royal-container">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Exclusive Offers ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            Royal Packages
          </h2>
          <div className="royal-divider mb-6" />
          <p className="font-body text-midnight-500 text-lg max-w-2xl mx-auto">
            Curated experiences designed to make your stay unforgettable.
            Each package is a doorway to royal living.
          </p>
        </FadeIn>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <ScaleIn key={offer.id} delay={idx * 150}>
              <div
                className="bg-white rounded-2xl shadow-lg border border-marble-200 overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${offer.color} p-6 relative overflow-hidden`}>
                  <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -translate-x-8 -translate-y-8" />
                  <Badge variant="gold" className="mb-3 text-xs">
                    {offer.badge}
                  </Badge>
                  <h3 className="font-heading text-xl font-bold text-marble-50 mb-1">
                    {offer.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="bg-white/20 text-marble-50 text-lg font-heading font-bold px-3 py-1 rounded-lg backdrop-blur-sm">
                      {offer.discount}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-midnight-500 font-body text-sm mb-6 leading-relaxed">
                    {offer.description}
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-heading font-bold text-crimson-700">
                        {offer.price}
                      </span>
                      <span className="text-midnight-400 line-through text-sm font-body mb-1">
                        {offer.originalPrice}
                      </span>
                    </div>
                    <p className="text-midnight-400 text-xs font-body mt-1">
                      <Clock className="w-3 h-3 inline mr-1" />
                      Valid until {offer.validUntil}
                    </p>
                  </div>

                  {/* CTA */}
                  <Link href="/booking">
                    <Button variant="outline" className="w-full group/btn">
                      Book This Package
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
              </ScaleIn>
            );
          })}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link href="/offers">
            <Button variant="gold" size="lg" className="px-4 text-base sm:px-10 sm:text-lg">
              View All Royal Packages
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
