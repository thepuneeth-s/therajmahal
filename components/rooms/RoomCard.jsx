"use client";

import Link from "next/link";
import { ArrowRight, Star, Users, Maximize } from "lucide-react";
import { Badge } from "../ui/Badge";
import { formatPrice } from "../../lib/formatters";

// Room icon/emoji map — matches the original design
const roomIcons = {
  "maharaja-suite": "👑",
  "royal-heritage": "🌹",
  "grand-deluxe": "🏰",
  "courtyard-room": "🌙",
  "throne-terrace": "🌅",
  "sheesh-mahal-suite": "💎",
  "zenana-retreat": "🪷",
  "durbar-hall-suite": "⚜️",
  "peacock-pavilion": "🦚",
  "hawa-mahal-room": "🪟",
  "royal-family-wing": "👨‍👩‍👧‍👦",
  "diwan-e-khas": "🏛️",
  "amber-fort-room": "🏯",
  "rani-mahal-suite": "👸",
  "mughal-garden-villa": "🌿",
  "jodhpur-blue-room": "🔵",
  "lake-palace-suite": "🌊",
  "raja-hunting-lodge": "🏹",
  "celestial-observatory": "🔭",
  "golden-thar-tent": "⛺",
  "jaipur-pink-suite": "🌸",
};

// Fallback images per room slug (Unsplash)
const roomImages = {
  "maharaja-suite": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
  "royal-heritage": "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80",
  "grand-deluxe": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  "courtyard-room": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80",
  "throne-terrace": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  "sheesh-mahal-suite": "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=600&q=80",
  "zenana-retreat": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=80",
  "durbar-hall-suite": "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80",
  "peacock-pavilion": "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=600&q=80",
  "hawa-mahal-room": "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
  "royal-family-wing": "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=600&q=80",
  "diwan-e-khas": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  "amber-fort-room": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  "rani-mahal-suite": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
  "mughal-garden-villa": "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80",
  "jodhpur-blue-room": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
  "lake-palace-suite": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
  "raja-hunting-lodge": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
  "celestial-observatory": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80",
  "golden-thar-tent": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
  "jaipur-pink-suite": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
};

export default function RoomCard({ room }) {
  // Support both DB format (snake_case) and legacy/constants format (camelCase)
  const slug = room.slug || room.id;
  const icon = roomIcons[slug] || room.icon || "🏰";
  const image = room.thumbnail || room.images?.[0] || roomImages[slug] || roomImages["grand-deluxe"];
  const price = room.base_price || room.basePrice || 0;
  const description = room.short_description || room.description || "";
  const size = room.size_sqft ? `${room.size_sqft} sq ft` : (room.size || "");
  const amenities = room.amenities || [];

  return (
    <Link href={`/rooms/${slug}`} className="group">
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
              {icon} {room.name}
            </span>
          </div>

          {room.is_featured && (
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-heading bg-gold-400 text-midnight-900">
                <Star className="w-3 h-3 mr-1 fill-current" /> Featured
              </span>
            </div>
          )}

          {/* Price */}
          <div className="absolute bottom-4 right-4">
            <span className="bg-midnight-950/80 text-gold-400 px-3 py-1.5 rounded-lg font-heading text-sm backdrop-blur-sm">
              From {formatPrice(price)}
              <span className="text-marble-400 text-xs">/night</span>
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-2 group-hover:text-crimson-700 transition-colors">
            {room.name}
          </h3>
          <p className="text-midnight-500 font-body text-sm mb-4 flex-1 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center gap-4 mb-4 text-midnight-400 text-xs font-heading">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {room.capacity} Guests
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="w-3.5 h-3.5" />
              {size}
            </span>
            {(room.bed_type || room.bedType) && (
              <span className="text-midnight-400">
                {room.bed_type || room.bedType}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {amenities.slice(0, 4).map((a) => (
              <span key={a} className="text-[10px] bg-marble-100 text-midnight-600 px-2 py-0.5 rounded-full">
                {a}
              </span>
            ))}
            {amenities.length > 4 && (
              <span className="text-[10px] text-gold-600 px-2 py-0.5">
                +{amenities.length - 4} more
              </span>
            )}
          </div>

          {room.availableCount > 1 && (
            <p className="mb-3 text-xs font-body text-peacock-700">
              {room.availableCount} rooms available
            </p>
          )}

          <div className="flex items-center text-crimson-700 font-heading text-sm tracking-wider group-hover:gap-2 gap-1 transition-all">
            View Details <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
