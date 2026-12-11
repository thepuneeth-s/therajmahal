"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

export default function RoomGallery({ images, roomName }) {
  const [current, setCurrent] = useState(0);

  const galleryImages = images && images.length > 0 ? images : [
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
  ];

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
          style={{ backgroundImage: `url('${galleryImages[current]}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/30 to-transparent" />

        {/* Navigation */}
        <button
          onClick={() => setCurrent((c) => (c - 1 + galleryImages.length) % galleryImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrent((c) => (c + 1) % galleryImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Counter */}
        <div className="absolute bottom-4 right-4 bg-midnight-950/60 backdrop-blur-md text-marble-50 px-3 py-1 rounded-full text-xs font-heading">
          {current + 1} / {galleryImages.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {galleryImages.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
              i === current ? "border-gold-400 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${img}')` }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
