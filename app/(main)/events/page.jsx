"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  PartyPopper, Users, Briefcase, Music2, Cake, Star, Calendar,
  MapPin, Camera, ChevronRight, Sparkles, Crown, Clock,
  UtensilsCrossed, Mic2, Wine, Gift, Building2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const EVENT_TYPES = [
  {
    id: "weddings",
    name: "Royal Weddings",
    icon: Crown,
    color: "from-crimson-600 to-crimson-800",
    capacity: "50 – 500 Guests",
    tagline: "A wedding worthy of kings and queens",
    description:
      "Host your dream wedding in a real palace. From intimate nikahs in the Sheesh Mahal to grand receptions in the Diwan-i-Am Hall, every celebration becomes a legendary affair.",
    features: [
      "Multiple venue options — indoor & outdoor",
      "Dedicated wedding planner & coordinator",
      "Custom décor: floral, lighting & themed setups",
      "In-house catering — multi-cuisine royal feast",
      "Luxury bridal suite & groom's room",
      "Baraat procession with elephant / vintage car",
      "Live entertainment — bands, DJs, folk artists",
      "Photography & videography coordination",
    ],
  },
  {
    id: "corporate",
    name: "Corporate Events",
    icon: Briefcase,
    color: "from-midnight-600 to-midnight-800",
    capacity: "10 – 300 Guests",
    tagline: "Business with royal distinction",
    description:
      "Impress clients, motivate teams, and host world-class conferences in a setting that exudes prestige. Our state-of-the-art facilities blend seamlessly with palace grandeur.",
    features: [
      "Diwan-i-Am Hall — boardroom to conference setup",
      "Full AV systems, projectors & staging",
      "High-speed dedicated WiFi",
      "Tea breaks, lunch & gala dinner packages",
      "Team building activities in palace grounds",
      "Executive airport transfers",
      "Welcome kits with branded amenities",
      "On-site tech support & event management",
    ],
  },
  {
    id: "festivals",
    name: "Festival Celebrations",
    icon: Sparkles,
    color: "from-saffron-500 to-saffron-700",
    capacity: "20 – 200 Guests",
    tagline: "Celebrate traditions in royal magnificence",
    description:
      "Diwali, Holi, Navratri, Christmas, New Year — experience India's vibrant festivals with authentic rituals, spectacular décor, and unforgettable celebrations in a palace setting.",
    features: [
      "Festival-themed palace decoration",
      "Traditional puja / ceremony arrangements",
      "Live folk music, dance & entertainment",
      "Festive menus — authentic regional cuisine",
      "Fireworks display (Diwali & New Year)",
      "Rangoli, mehndi & craft workshops",
      "Dress-up in traditional royal attire",
      "Photo booth with festive props",
    ],
  },
  {
    id: "milestone",
    name: "Milestone Celebrations",
    icon: Cake,
    color: "from-purple-500 to-purple-700",
    capacity: "10 – 150 Guests",
    tagline: "Mark life's greatest moments in a palace",
    description:
      "Birthdays, anniversaries, graduations, retirements — every milestone deserves a celebration as extraordinary as the person it honours.",
    features: [
      "Private dining halls & garden venues",
      "Custom cakes & dessert stations",
      "Personalised décor & theme design",
      "Live entertainment & DJ options",
      "Curated gift hampers for guests",
      "Photography & videography packages",
      "Kid-friendly celebrations with activities",
      "Surprise setup & coordination",
    ],
  },
];

const VENUES = [
  {
    name: "Diwan-i-Am Hall",
    capacity: "Up to 500",
    type: "Grand Ballroom",
    desc: "Our largest venue with soaring ceilings, crystal chandeliers, and hand-painted murals. Perfect for weddings and galas.",
  },
  {
    name: "Sheesh Mahal",
    capacity: "Up to 80",
    type: "Mirror Palace",
    desc: "An intimate jewel box of mirrors and gold leaf. Ideal for engagement ceremonies, sangeets, and VIP dinners.",
  },
  {
    name: "Royal Gardens",
    capacity: "Up to 300",
    type: "Outdoor Lawns",
    desc: "Manicured gardens with fountain courtyards, lantern pathways, and palace backdrop. Stunning for sunset ceremonies.",
  },
  {
    name: "Durbar Terrace",
    capacity: "Up to 120",
    type: "Rooftop Venue",
    desc: "Open-air rooftop with panoramic city views, perfect for cocktail nights, New Year celebrations, and starlit dinners.",
  },
];

const EVENT_SERVICES = [
  { icon: UtensilsCrossed, title: "Royal Catering", desc: "Multi-cuisine menus from Indian royal thalis to international fine dining" },
  { icon: Music2, title: "Entertainment", desc: "Live bands, DJs, folk dancers, ghazal singers & classical musicians" },
  { icon: Camera, title: "Photography", desc: "Curated list of top photographers & videographers for your event" },
  { icon: Wine, title: "Beverage Packages", desc: "Premium bars, mocktail stations, chai counters & custom cocktails" },
  { icon: Gift, title: "Guest Favours", desc: "Handcrafted Rajasthani gift hampers and personalised keepsakes" },
  { icon: Building2, title: "Guest Rooms", desc: "Special group rates for attendee accommodation at the hotel" },
];

export default function EventsBookingPage() {
  const router = useRouter();
  const [activeEvent, setActiveEvent] = useState("weddings");
  const selected = EVENT_TYPES.find((e) => e.id === activeEvent);
  const SelectedIcon = selected?.icon;

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            ✦ Celebrations & Occasions ✦
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Events &amp; Celebrations
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            From fairy-tale weddings to corporate summits and festive galas — host your most important
            occasions in the regal splendour of The Rajmahal Grand.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-saffron-500/10 border border-saffron-400/20 rounded-full px-5 py-2.5">
            <PartyPopper className="w-4 h-4 text-saffron-400" />
            <span className="text-saffron-300 text-sm font-body">Every event becomes a royal affair</span>
          </div>
        </div>
      </section>

      {/* Event Type Tabs + Detail */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container">
          <div className="text-center mb-10">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Choose Your Occasion</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Event Types</h2>
            <div className="royal-divider" />
          </div>

          {/* Tab Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {EVENT_TYPES.map((evt) => {
              const Icon = evt.icon;
              return (
                <button
                  key={evt.id}
                  onClick={() => setActiveEvent(evt.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-heading text-sm tracking-wide transition-all ${
                    activeEvent === evt.id
                      ? "bg-crimson-700 text-white shadow-lg"
                      : "bg-white border border-gold-200 text-midnight-600 hover:border-gold-400"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {evt.name}
                </button>
              );
            })}
          </div>

          {/* Selected Event Detail */}
          {selected && (
            <div className="bg-white border border-gold-200/50 rounded-2xl overflow-hidden shadow-sm">
              <div className={`h-2 bg-gradient-to-r ${selected.color}`} />
              <div className="p-6 md:p-10">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center`}>
                        <SelectedIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl text-midnight-800 tracking-wide">{selected.name}</h3>
                        <p className="font-script text-gold-600 text-sm">{selected.tagline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mb-5 text-sm text-midnight-500 font-body">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-gold-500" /> {selected.capacity}
                      </span>
                    </div>
                    <p className="font-body text-midnight-600 leading-relaxed mb-6">{selected.description}</p>
                    <Button variant="gold" size="lg" onClick={() => router.push(`/events/book?event=${selected.id}`)}>
                      Request a Quote
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-heading text-sm text-gold-700 tracking-wider uppercase mb-4">What&apos;s Included</h4>
                    <ul className="space-y-3">
                      {selected.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Star className="w-3.5 h-3.5 text-gold-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-midnight-600 font-body">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Venues */}
      <section className="bg-white py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Royal Spaces</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Our Venues</h2>
            <div className="royal-divider mb-4" />
            <p className="text-midnight-500 font-body max-w-2xl mx-auto">
              From grand ballrooms to intimate garden courtyards — find the perfect setting for your celebration.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VENUES.map((venue, idx) => (
              <Card key={idx} className="border-gold-200/50 hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-2 bg-gold-gradient" />
                <CardContent className="p-5">
                  <span className="text-[10px] font-heading tracking-wider uppercase text-gold-600 bg-gold-50 px-2.5 py-1 rounded-full">
                    {venue.type}
                  </span>
                  <h3 className="font-heading text-lg text-midnight-800 tracking-wide mt-3 mb-1">{venue.name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-midnight-400 font-body mb-3">
                    <Users className="w-3.5 h-3.5" /> {venue.capacity}
                  </div>
                  <p className="text-xs text-midnight-500 font-body leading-relaxed">{venue.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Services */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">Seamless Execution</span>
            <h2 className="font-display text-3xl md:text-4xl text-crimson-700 mt-3 mb-3">Event Services</h2>
            <div className="royal-divider mb-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENT_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="bg-white border border-gold-200/50 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 bg-saffron-50 rounded-full flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-saffron-600" />
                  </div>
                  <h3 className="font-heading text-sm text-midnight-800 tracking-wide mb-1">{service.title}</h3>
                  <p className="text-xs text-midnight-500 font-body leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-midnight-900 to-crimson-900 py-16">
        <div className="royal-container text-center">
          <PartyPopper className="w-10 h-10 text-gold-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl text-marble-50 mb-3">Let&apos;s Plan Your Royal Event</h2>
          <p className="font-body text-marble-300 max-w-xl mx-auto mb-6">
            Our Events Director is ready to bring your vision to life. Share your ideas and we&apos;ll handle every detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center text-sm font-body">
            <Button variant="gold" size="lg" onClick={() => router.push("/contact")}>
              Contact Events Team
            </Button>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-marble-300">
              <span>✉ events@rajmahalgrand.com</span>
              <span className="hidden sm:inline text-marble-500">|</span>
              <span>☎ +91 98765 43211</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
