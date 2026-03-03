"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Users, Maximize, Star, Calendar, Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import RoomGallery from "@/components/rooms/RoomGallery";
import RoomAmenities from "@/components/rooms/RoomAmenities";
import { ROOM_TYPES } from "@/lib/constants";
import { formatPrice } from "@/lib/formatters";

export default function RoomDetailPage() {
  const params = useParams();
  const room = ROOM_TYPES.find((r) => r.id === params.id);

  if (!room) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-marble-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🏰</p>
          <h2 className="font-heading text-2xl text-midnight-800 mb-4">Room Not Found</h2>
          <Link href="/rooms">
            <Button variant="outline">Back to Rooms</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-body text-midnight-500 mb-6">
          <Link href="/rooms" className="hover:text-crimson-700 transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            All Rooms
          </Link>
          <span>/</span>
          <span className="text-midnight-800">{room.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <RoomGallery images={room.images} roomName={room.name} />

            {/* Room Info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="gold">{room.icon} {room.name}</Badge>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="text-midnight-500 text-sm ml-1">(48 reviews)</span>
                </div>
              </div>

              <h1 className="font-display text-3xl md:text-4xl text-crimson-700 mb-4">
                {room.name}
              </h1>

              <p className="font-body text-midnight-600 text-lg leading-relaxed mb-6">
                {room.description}. Immerse yourself in the grandeur of Rajmahal&apos;s royal heritage
                with hand-crafted furnishings, silk textiles, and breathtaking views. Every detail
                has been curated to make you feel like true royalty.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Users className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">Up to {room.capacity}</p>
                  <p className="text-midnight-500 text-xs">Guests</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Maximize className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">{room.size}</p>
                  <p className="text-midnight-500 text-xs">Room Size</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-marble-200 text-center">
                  <Crown className="w-5 h-5 text-crimson-700 mx-auto mb-2" />
                  <p className="font-heading font-semibold text-midnight-950">King Bed</p>
                  <p className="text-midnight-500 text-xs">Bed Type</p>
                </div>
              </div>

              {/* Amenities */}
              <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-4">
                Room Amenities
              </h3>
              <RoomAmenities amenities={room.amenities} />

              {/* Features */}
              <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-4 mt-8">
                Special Features
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {room.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-peacock-500" />
                    <span className="font-body text-midnight-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-2xl shadow-xl border border-marble-200 p-6">
              {/* Price */}
              <div className="text-center mb-6 pb-6 border-b border-marble-200">
                <p className="text-midnight-500 text-sm font-body mb-1">Starting from</p>
                <p className="font-display text-3xl text-crimson-700">
                  {formatPrice(room.basePrice)}
                </p>
                <p className="text-midnight-400 text-sm font-body">per night</p>
                <p className="text-gold-600 text-xs font-heading mt-2">
                  Weekend: {formatPrice(room.weekendPrice)}/night
                </p>
              </div>

              {/* Quick Booking Form */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-1">
                    Check In
                  </label>
                  <input
                    type="date"
                    className="w-full border border-marble-300 rounded-lg px-4 py-2.5 font-body text-sm focus:ring-2 focus:ring-gold-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-1">
                    Check Out
                  </label>
                  <input
                    type="date"
                    className="w-full border border-marble-300 rounded-lg px-4 py-2.5 font-body text-sm focus:ring-2 focus:ring-gold-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-heading text-midnight-500 tracking-wider uppercase block mb-1">
                    Guests
                  </label>
                  <select className="w-full border border-marble-300 rounded-lg px-4 py-2.5 font-body text-sm focus:ring-2 focus:ring-gold-400 focus:outline-none">
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Link href={`/booking?room=${room.id}`}>
                <Button variant="default" size="lg" className="w-full mb-3">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book This Room
                </Button>
              </Link>

              <Link href={`/booking?room=${room.id}`}>
                <Button variant="outlineGold" size="default" className="w-full">
                  Check Availability
                </Button>
              </Link>

              {/* Info */}
              <div className="mt-6 pt-6 border-t border-marble-200 space-y-2">
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Free cancellation up to 48hrs
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Breakfast included
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Complimentary Wi-Fi
                </p>
                <p className="text-xs text-midnight-500 font-body flex items-center gap-1">
                  <Check className="w-3 h-3 text-peacock-500" /> Welcome drink on arrival
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
