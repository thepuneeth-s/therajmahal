"use client";

import { useState } from "react";
import { SlidersHorizontal, Search } from "lucide-react";
import { Button } from "../ui/Button";

const roomTypeFilters = [
  { id: "all", label: "All Rooms" },
  { id: "maharaja-suite", label: "👑 Maharaja" },
  { id: "royal-heritage", label: "🌹 Heritage" },
  { id: "grand-deluxe", label: "🏰 Deluxe" },
  { id: "courtyard-room", label: "🌙 Courtyard" },
  { id: "throne-terrace", label: "🌅 Terrace" },
  { id: "sheesh-mahal-suite", label: "💎 Sheesh Mahal" },
  { id: "zenana-retreat", label: "🪷 Zenana" },
  { id: "durbar-hall-suite", label: "⚜️ Durbar Hall" },
  { id: "peacock-pavilion", label: "🦚 Peacock" },
  { id: "hawa-mahal-room", label: "🪟 Hawa Mahal" },
  { id: "royal-family-wing", label: "👨‍👩‍👧‍👦 Family Wing" },
  { id: "diwan-e-khas", label: "🏛️ Presidential" },
  { id: "amber-fort-room", label: "🏯 Amber Fort" },
  { id: "rani-mahal-suite", label: "👸 Rani Mahal" },
  { id: "mughal-garden-villa", label: "🌿 Mughal Garden" },
  { id: "jodhpur-blue-room", label: "🔵 Jodhpur Blue" },
  { id: "lake-palace-suite", label: "🌊 Lake Palace" },
  { id: "raja-hunting-lodge", label: "🏹 Hunting Lodge" },
  { id: "celestial-observatory", label: "🔭 Observatory" },
  { id: "golden-thar-tent", label: "⛺ Thar Tent" },
  { id: "jaipur-pink-suite", label: "🌸 Jaipur Pink" },
];

const priceFilters = [
  { id: "all", label: "Any Price" },
  { id: "under-25k", label: "Under ₹25,000" },
  { id: "25k-50k", label: "₹25K – ₹50K" },
  { id: "50k-100k", label: "₹50K – ₹1L" },
  { id: "100k-plus", label: "₹1 Lakh+" },
];

export default function RoomFilters({ activeType, setActiveType, priceRange, setPriceRange }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-marble-200 p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-5 h-5 text-crimson-700" />
        <h3 className="font-heading font-semibold text-midnight-950">Filter Rooms</h3>
      </div>

      {/* Room Type Filters */}
      <div className="mb-4">
        <p className="text-xs font-heading text-midnight-500 tracking-wider uppercase mb-2">Room Type</p>
        <div className="flex flex-wrap gap-2">
          {roomTypeFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveType(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-heading tracking-wider transition-all ${
                activeType === filter.id
                  ? "bg-crimson-700 text-marble-50 shadow-md"
                  : "bg-marble-100 text-midnight-600 hover:bg-marble-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-xs font-heading text-midnight-500 tracking-wider uppercase mb-2">Price Range</p>
        <div className="flex flex-wrap gap-2">
          {priceFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setPriceRange(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-heading tracking-wider transition-all ${
                priceRange === filter.id
                  ? "bg-gold-400 text-midnight-950 shadow-md"
                  : "bg-marble-100 text-midnight-600 hover:bg-marble-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
