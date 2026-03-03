"use client";

import Link from "next/link";
import { ArrowRight, Star, Users, Maximize } from "lucide-react";
import { Badge } from "../ui/Badge";
import { formatPrice } from "../../lib/formatters";

const roomImages = {
  "maharaja-suite": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
  "royal-heritage": "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80",
  "grand-deluxe": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  "courtyard-room": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80",
  "throne-terrace": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  "sheesh-mahal-suite": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
  "zenana-retreat": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=80",
  "durbar-hall-suite": "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80",
  "peacock-pavilion": "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=600&q=80",
  "hawa-mahal-room": "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
  "royal-family-wing": "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=600&q=80",
  "diwan-e-khas": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
};

export default function RoomCard({ room }) {
  const image = roomImages[room.id] || roomImages["grand-deluxe"];

  return (
    <Link href={`/rooms/${room.id}`} className="group">
      <div className="royal-card h-full flex flex-col">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url('${image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/60 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-heading tracking-wider bg-midnight-950/70 text-gold-400 border border-gold-400/50 backdrop-blur-sm shadow-lg">
              {room.icon} {room.name}
            </span>
          </div>

          {/* Price */}
          <div className="absolute bottom-4 right-4">
            <span className="bg-midnight-950/80 text-gold-400 px-3 py-1.5 rounded-lg font-heading text-sm backdrop-blur-sm">
              From {formatPrice(room.basePrice)}
              <span className="text-marble-400 text-xs">/night</span>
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

          <div className="flex items-center gap-4 mb-4 text-midnight-400 text-xs font-heading">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {room.capacity} Guests
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="w-3.5 h-3.5" />
              {room.size}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {room.amenities.slice(0, 4).map((a) => (
              <span key={a} className="text-[10px] bg-marble-100 text-midnight-600 px-2 py-0.5 rounded-full">
                {a}
              </span>
            ))}
            {room.amenities.length > 4 && (
              <span className="text-[10px] text-gold-600 px-2 py-0.5">
                +{room.amenities.length - 4} more
              </span>
            )}
          </div>

          <div className="flex items-center text-crimson-700 font-heading text-sm tracking-wider group-hover:gap-2 gap-1 transition-all">
            View Details <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
