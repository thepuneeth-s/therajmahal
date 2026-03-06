"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, ScaleIn } from "../ui/ScrollAnimations";
import { AMENITIES } from "../../lib/constants";

const amenityImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=600&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
  "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80",
];

export default function AmenitiesSection() {
  return (
    <section className="royal-section bg-midnight-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 75% 75%, #D4AF37 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div className="royal-container relative z-10">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-400 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Royal Experiences ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-marble-50 mt-3 mb-4">
            Palace Amenities
          </h2>
          <div className="w-24 h-0.5 bg-gold-400 mx-auto mb-6" />
          <p className="font-body text-marble-400 text-lg max-w-2xl mx-auto">
            Immerse yourself in a world of royal indulgence — from Ayurvedic wellness to fine dining,
            every experience is crafted for the Maharaja in you.
          </p>
        </FadeIn>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMENITIES.map((amenity, index) => (
            <ScaleIn key={amenity.id} delay={index * 120}>
            <Link
              href={`/amenities#${amenity.id}`}
              className="group relative h-80 rounded-xl overflow-hidden block"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${amenityImages[index]}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/40 to-transparent group-hover:from-midnight-950/95 transition-all" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="text-4xl mb-3">{amenity.icon}</div>
                <h3 className="font-heading text-2xl font-semibold text-marble-50 mb-1">
                  {amenity.name}
                </h3>
                <p className="text-gold-400 font-heading text-sm tracking-wider mb-3">
                  {amenity.subtitle}
                </p>
                <p className="text-marble-300 font-body text-sm mb-4 line-clamp-2 group-hover:line-clamp-none transition-all">
                  {amenity.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {amenity.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[11px] bg-gold-400/20 text-gold-300 px-2 py-1 rounded-full border border-gold-400/30"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-gold-400 font-heading text-sm tracking-wider group-hover:gap-2 gap-1 transition-all">
                  Explore
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
