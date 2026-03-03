"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Calendar, Star, Wine, Music2, Sparkles, Camera, Gift, Clock, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const COUPLE_PACKAGES = [
  {
    id: "romantic-escape",
    name: "Romantic Royal Escape",
    duration: "2 Nights / 3 Days",
    price: "₹45,000",
    perNote: "per couple",
    icon: Heart,
    color: "from-rose-500 to-crimson-700",
    tagline: "An intimate retreat fit for royalty",
    highlights: [
      "Royal Heritage Suite with palace views",
      "Private candlelit dinner on the terrace",
      "Couples Ayurvedic spa — 90 min session",
      "Rose petal turndown & champagne on arrival",
      "Late check-out until 2 PM",
    ],
    popular: false,
  },
  {
    id: "honeymoon-maharaja",
    name: "Maharaja Honeymoon",
    duration: "3 Nights / 4 Days",
    price: "₹85,000",
    perNote: "per couple",
    icon: Sparkles,
    color: "from-gold-500 to-gold-700",
    tagline: "Begin your forever in a palace of dreams",
    highlights: [
      "Maharaja Suite with private terrace",
      "3 candlelit private dinners (rooftop, garden, suite)",
      "Daily couples spa rituals — Ayurveda & aromatherapy",
      "Heritage city tour in vintage car",
      "Professional photoshoot in palace grounds",
      "Complimentary airport luxury transfers",
      "In-suite breakfast every morning",
    ],
    popular: true,
  },
  {
    id: "anniversary-celebration",
    name: "Anniversary Celebration",
    duration: "2 Nights / 3 Days",
    price: "₹65,000",
    perNote: "per couple",
    icon: Gift,
    color: "from-purple-500 to-purple-800",
    tagline: "Celebrate your milestone in royal grandeur",
    highlights: [
      "Royal Heritage Suite with flower decoration",
      "Customised anniversary cake & celebration setup",
      "Couples spa with champagne & chocolate",
      "Private dinner at Durbar fine dining with curated menu",
      "Keepsake gift box with handcrafted Rajasthani art",
      "Sunrise yoga session for two",
    ],
    popular: false,
  },
];

const ROMANTIC_EXPERIENCES = [
  { icon: Wine, title: "Palace Wine Tasting", desc: "Curated selection of premium Indian & international wines in the Zenana Lounge" },
  { icon: Music2, title: "Live Ghazal Evening", desc: "Private serenade by maestro musicians under the stars" },
  { icon: Camera, title: "Royal Photoshoot", desc: "Professional photographer capturing your love story in palace settings" },
  { icon: Star, title: "Stargazing on Terrace", desc: "Telescope night with desserts on the palace rooftop" },
  { icon: MapPin, title: "Heritage Sunset Tour", desc: "Private guided tour of Jaipur's romantic landmarks at golden hour" },
  { icon: Gift, title: "Custom Love Letters", desc: "Hand-calligraphed love letters on royal parchment, sealed with wax" },
];

export default function CouplesBookingPage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            ✦ Love & Celebrations ✦
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Couples &amp; Love Memories
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            From honeymoons to anniversaries, experience the most romantic chapters of your love story
            in the timeless grandeur of The Rajmahal Grand.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-rose-500/10 border border-rose-400/20 rounded-full px-5 py-2.5">
            <Heart className="w-4 h-4 text-rose-400" />
            <span className="text-rose-300 text-sm font-body">Every moment together, a memory forever</span>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Curated For Two</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Couples Packages</h2>
            <div className="royal-divider mb-4" />
            <p className="text-midnight-500 font-body max-w-2xl mx-auto">
              Each package is thoughtfully crafted to create unforgettable moments for you and your beloved.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {COUPLE_PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <Card
                  key={pkg.id}
                  className={`border-gold-200/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer relative flex flex-col ${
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
                  <CardContent className="p-6 flex flex-col flex-1">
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
                    <ul className="space-y-2.5 mb-6 flex-1">
                      {pkg.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Heart className="w-3.5 h-3.5 text-rose-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-midnight-600 font-body">{h}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="gold"
                      className="w-full mt-auto"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/booking?package=${pkg.id}&type=couples`);
                      }}
                    >
                      Reserve This Package
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Romantic Experiences */}
      <section className="bg-white py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Add-On Experiences</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Romantic Extras</h2>
            <div className="royal-divider mb-4" />
            <p className="text-midnight-500 font-body max-w-2xl mx-auto">
              Elevate your stay with bespoke romantic experiences, each designed to create memories that last a lifetime.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROMANTIC_EXPERIENCES.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div key={idx} className="bg-marble-50 border border-gold-200/50 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-rose-500" />
                  </div>
                  <h3 className="font-heading text-sm text-midnight-800 tracking-wide mb-1">{exp.title}</h3>
                  <p className="text-xs text-midnight-500 font-body leading-relaxed">{exp.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-midnight-900 to-crimson-900 py-16">
        <div className="royal-container text-center">
          <Heart className="w-10 h-10 text-gold-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl text-marble-50 mb-3">Plan Your Perfect Love Memories</h2>
          <p className="font-body text-marble-300 max-w-xl mx-auto mb-6">
            Our Couples Concierge is dedicated to crafting every detail of your love story. Share your vision and we&apos;ll create the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="gold" size="lg" onClick={() => router.push("/contact")}>
              Speak to Couples Concierge
            </Button>
            <Button variant="outline" size="lg" className="border-gold-400 text-gold-400 hover:bg-gold-400/10" onClick={() => router.push("/rooms")}>
              Browse Suites
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
