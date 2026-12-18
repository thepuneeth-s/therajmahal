"use client";

import Link from "next/link";
import { ArrowRight, Star, Users, Maximize } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { FadeIn, ScaleIn } from "../ui/ScrollAnimations";
import { ROOM_TYPES } from "../../lib/constants";
import { formatPrice } from "../../lib/formatters";

const featuredRooms = ROOM_TYPES.slice(0, 3);

export default function FeaturedRooms() {
  return (
    <section className="royal-section bg-marble-50">
      <div className="royal-container">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Royal Accommodations ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            Our Finest Rooms & Suites
          </h2>
          <div className="royal-divider mb-6" />
          <p className="font-body text-midnight-500 text-lg max-w-2xl mx-auto">
            Each room is a masterpiece of Indian royal design — handcrafted furnishings,
            silk fabrics, and views that take your breath away.
          </p>
        </FadeIn>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredRooms.map((room, index) => (
            <ScaleIn key={room.id} delay={index * 150}>
            <Link href={`/rooms/${room.id}`} className="group">
              <div className="royal-card h-full flex flex-col">
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${room.images?.[0] || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-midnight-950/80 backdrop-blur-sm text-gold-400 border border-gold-400/50 rounded-full px-4 py-1.5 text-sm font-heading font-semibold tracking-wide shadow-lg">
                      <span className="text-base leading-none">{room.icon}</span> {room.name}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-midnight-950/80 text-gold-400 px-3 py-1.5 rounded-lg font-heading text-sm backdrop-blur-sm">
                      From {formatPrice(room.basePrice)}<span className="text-marble-400 text-xs">/night</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-2 group-hover:text-crimson-700 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-midnight-500 font-body text-sm mb-4 flex-1">
                    {room.description}
                  </p>

                  {/* Room Info */}
                  <div className="flex items-center gap-4 mb-4 text-midnight-400 text-xs font-heading">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Up to {room.capacity} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5" />
                      {room.size}
                    </span>
                  </div>

                  {/* Amenities Preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.amenities.slice(0, 4).map((amenity) => (
                      <span
                        key={amenity}
                        className="text-[11px] bg-marble-100 text-midnight-600 px-2 py-1 rounded-full font-body"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 4 && (
                      <span className="text-[11px] text-gold-600 px-2 py-1 font-heading">
                        +{room.amenities.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-crimson-700 font-heading text-sm tracking-wider group-hover:gap-3 gap-1 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
            </ScaleIn>
          ))}
        </div>

        {/* View All */}
        <FadeIn delay={400} className="text-center mt-12">
          <Link href="/rooms">
            <Button variant="outline" size="lg" className="px-4 text-base sm:px-10 sm:text-lg">
              View All Rooms & Suites
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
