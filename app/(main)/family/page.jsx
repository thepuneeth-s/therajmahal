"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Baby, Gamepad2, TreePine, UtensilsCrossed, Star, ShieldCheck, Clock, MapPin, Waves, ChevronRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const FAMILY_PACKAGES = [
  {
    id: "royal-family-retreat",
    name: "Royal Family Retreat",
    duration: "2 Nights / 3 Days",
    price: "₹55,000",
    perNote: "for family of 4",
    icon: Users,
    color: "from-peacock-500 to-peacock-700",
    tagline: "A palace adventure for the whole family",
    highlights: [
      "Interconnecting Grand Deluxe rooms",
      "Kids welcome kit — toys, colouring books & sweets",
      "Daily buffet breakfast for 2 adults + 2 children",
      "2 hours supervised kids' activity club per day",
      "Family poolside dining experience",
      "Complimentary crib or rollaway bed",
    ],
    popular: false,
  },
  {
    id: "maharaja-family-experience",
    name: "Maharaja Family Experience",
    duration: "3 Nights / 4 Days",
    price: "₹95,000",
    perNote: "for family of 4",
    icon: Star,
    color: "from-gold-500 to-gold-700",
    tagline: "Live like royal family — every member is a prince or princess",
    highlights: [
      "Maharaja Suite + adjoining kids room",
      "Private butler service throughout your stay",
      "Daily breakfast + 1 family dinner at Durbar",
      "Full-day heritage tour with child-friendly guide",
      "Kids' Rajasthani dress-up & storytelling session",
      "Family spa — parents massage + kids' mini facial",
      "Complimentary airport transfers in luxury SUV",
      "In-room kids' movie night with popcorn setup",
    ],
    popular: true,
  },
  {
    id: "festive-family-fun",
    name: "Festive Family Fun",
    duration: "3 Nights / 4 Days",
    price: "₹75,000",
    perNote: "for family of 4",
    icon: Heart,
    color: "from-saffron-500 to-saffron-700",
    tagline: "Celebrate traditions together in a palace setting",
    highlights: [
      "Courtyard Room (family configuration)",
      "Festival-themed decor & traditional welcome",
      "Cooking class — learn to make festive sweets together",
      "Puppet show & folk performance for kids",
      "Rangoli making, kite flying & craft workshops",
      "Family photo in traditional Rajasthani attire",
      "Festive dinner with live music",
    ],
    popular: false,
  },
];

const KIDS_ACTIVITIES = [
  { icon: Gamepad2, title: "Royal Play Zone", desc: "Indoor games room with carrom, table tennis, board games & video gaming corner", age: "Ages 4–16" },
  { icon: TreePine, title: "Palace Garden Adventures", desc: "Treasure hunts, nature walks & outdoor games in the royal gardens", age: "Ages 5–12" },
  { icon: UtensilsCrossed, title: "Junior Chef Academy", desc: "Kids learn to make traditional Indian sweets & snacks with our pastry chef", age: "Ages 6–14" },
  { icon: Baby, title: "Little Maharaja Nursery", desc: "Certified childcare with storytime, arts & crafts for the youngest guests", age: "Ages 0–4" },
  { icon: Waves, title: "Kids' Pool & Splash Zone", desc: "Shallow pool area with gentle slides, water toys & lifeguard supervision", age: "Ages 3–12" },
  { icon: MapPin, title: "Heritage Discovery Trail", desc: "Fun scavenger hunt through the palace with historical stories & prizes", age: "Ages 7–15" },
];

const FAMILY_AMENITIES = [
  "Complimentary cribs & rollaway beds",
  "Child-proof room setup on request",
  "Kids' dining menu at all restaurants",
  "Baby monitor available at front desk",
  "High chairs in all dining spaces",
  "Paediatrician on call 24/7",
  "Children under 6 stay & eat free",
  "Laundry express for baby clothes",
];

export default function FamilyBookingPage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            ✦ Royal Family Getaways ✦
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Family Holidays
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            Create cherished memories with your loved ones in the royal splendour of The Rajmahal Grand.
            Every family member — from the tiniest prince to the wisest grandparent — is treated like royalty.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-peacock-500/10 border border-peacock-400/20 rounded-full px-5 py-2.5">
            <Users className="w-4 h-4 text-peacock-400" />
            <span className="text-peacock-300 text-sm font-body">Children under 6 stay &amp; eat free</span>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Crafted For Families</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Family Packages</h2>
            <div className="royal-divider mb-4" />
            <p className="text-midnight-500 font-body max-w-2xl mx-auto">
              Spacious rooms, kid-friendly activities, and experiences the whole family will treasure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {FAMILY_PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <Card
                  key={pkg.id}
                  className={`border-gold-200/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer relative ${
                    selectedPackage === pkg.id ? "ring-2 ring-gold-400" : ""
                  }`}
                  onClick={() => setSelectedPackage(pkg.id)}
                >
                  {pkg.popular && (
                    <div className="absolute top-4 right-4 bg-gold-500 text-white text-[10px] font-heading tracking-wider uppercase px-3 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className={`h-3 bg-gradient-to-r ${pkg.color}`} />
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-heading text-xl text-midnight-800 tracking-wide mb-1">{pkg.name}</h3>
                    <p className="font-script text-gold-600 text-sm mb-3">{pkg.tagline}</p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="font-heading text-2xl text-crimson-700">{pkg.price}</span>
                      <span className="text-xs text-midnight-400 font-body">{pkg.perNote}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-midnight-500 font-body mb-5">
                      <Clock className="w-3.5 h-3.5 text-gold-500" />
                      <span>{pkg.duration}</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {pkg.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Star className="w-3.5 h-3.5 text-gold-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-midnight-600 font-body">{h}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="gold"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/booking?package=${pkg.id}&type=family`);
                      }}
                    >
                      Book This Package
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kids Activities */}
      <section className="bg-white py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Little Royals</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Kids&apos; Activities</h2>
            <div className="royal-divider mb-4" />
            <p className="text-midnight-500 font-body max-w-2xl mx-auto">
              While you relax, your little ones embark on their own royal adventure.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {KIDS_ACTIVITIES.map((activity, idx) => {
              const Icon = activity.icon;
              return (
                <div key={idx} className="bg-marble-50 border border-gold-200/50 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-peacock-50 rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-peacock-600" />
                    </div>
                    <span className="text-[10px] font-heading tracking-wider uppercase bg-gold-100 text-gold-700 px-2.5 py-1 rounded-full">
                      {activity.age}
                    </span>
                  </div>
                  <h3 className="font-heading text-sm text-midnight-800 tracking-wide mb-1">{activity.title}</h3>
                  <p className="text-xs text-midnight-500 font-body leading-relaxed">{activity.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Family Amenities */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Family Comforts</span>
            <h2 className="font-display text-3xl text-crimson-700 mt-3 mb-3">Always Included</h2>
            <div className="royal-divider" />
          </div>
          <div className="bg-white border border-gold-200/50 rounded-xl p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FAMILY_AMENITIES.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-peacock-500 flex-shrink-0" />
                  <span className="text-sm text-midnight-600 font-body">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-midnight-900 to-crimson-900 py-16">
        <div className="royal-container text-center">
          <Users className="w-10 h-10 text-gold-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl text-marble-50 mb-3">Plan Your Family Royal Retreat</h2>
          <p className="font-body text-marble-300 max-w-xl mx-auto mb-6">
            Our Family Concierge understands that every family is unique. Tell us your needs and we&apos;ll tailor the perfect stay.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="gold" size="lg" onClick={() => router.push("/contact")}>
              Speak to Family Concierge
            </Button>
            <Button variant="outline" size="lg" className="border-gold-400 text-gold-400 hover:bg-gold-400/10" onClick={() => router.push("/rooms")}>
              Browse Family Rooms
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
