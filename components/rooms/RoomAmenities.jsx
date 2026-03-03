import { Wifi, Coffee, Bath, Tv, Wind, UtensilsCrossed, ShieldCheck, Dumbbell, Waves, CarFront, Gem, Crown } from "lucide-react";

const amenityIcons = {
  "Wi-Fi": Wifi,
  "Mini Bar": Coffee,
  "Rain Shower": Bath,
  "Room Service": UtensilsCrossed,
  "Safe Box": ShieldCheck,
  "King Bed": Crown,
  "Queen Bed": Crown,
  "Double Bed": Crown,
  "Marble Bathroom": Bath,
  "Private Butler": Crown,
  "Jacuzzi": Waves,
  "Silk Robes": Gem,
  default: Gem,
};

export default function RoomAmenities({ amenities }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {amenities.map((amenity) => {
        const Icon = amenityIcons[amenity] || amenityIcons.default;
        return (
          <div
            key={amenity}
            className="flex items-center gap-3 bg-marble-50 rounded-lg p-3 border border-marble-200"
          >
            <div className="w-8 h-8 bg-gold-400/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4 text-gold-600" />
            </div>
            <span className="text-sm font-body text-midnight-700">{amenity}</span>
          </div>
        );
      })}
    </div>
  );
}
