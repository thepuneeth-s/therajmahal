"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarDays, Crown, Gift, Users, Sparkles, ArrowRight, Clock, Star,
  Heart, PartyPopper, Sun, Snowflake, Flame, Music, Baby, TreePine,
  Palmtree, Gem, Cake, GlassWater, Leaf, Camera, Bike, ChevronDown,
  Check, Ticket, Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

/* Format price in Indian numbering (e.g. 15,00,000) — consistent on server & client */
function formatINR(num) {
  const str = num.toString();
  if (str.length <= 3) return str;
  const last3 = str.slice(-3);
  const rest = str.slice(0, -3);
  const formatted = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return formatted + "," + last3;
}

const OFFER_CATEGORIES = [
  { id: "all", label: "All Offers", icon: Sparkles },
  { id: "couples", label: "Couples & Romance", icon: Heart },
  { id: "wedding", label: "Weddings", icon: Gem },
  { id: "family", label: "Family", icon: Users },
  { id: "festival", label: "Festivals", icon: PartyPopper },
  { id: "seasonal", label: "Seasonal", icon: Sun },
  { id: "wellness", label: "Wellness", icon: Leaf },
  { id: "events", label: "Events & Celebrations", icon: Music },
];

const OFFERS = [
  /* ═══════════════ COUPLES & ROMANCE ═══════════════ */
  {
    id: "royal-honeymoon",
    title: "Royal Honeymoon Escape",
    subtitle: "Begin your forever in royal splendour",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    discount: "25% OFF",
    originalPrice: 59800,
    price: 44850,
    duration: "3 Nights / 4 Days",
    validUntil: "Dec 31, 2026",
    tag: "Most Popular",
    category: "couples",
    featured: true,
    includes: [
      "Maharaja Suite with palace view",
      "Couple's spa treatment (60 min)",
      "Candlelight dinner by the pool",
      "Flower & champagne room decoration",
      "Airport transfer (return)",
      "Complimentary breakfast daily",
    ],
  },
  {
    id: "romantic-weekend",
    title: "Weekend Love Getaway",
    subtitle: "Two days of undivided togetherness",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
    discount: "20% OFF",
    originalPrice: 32000,
    price: 25600,
    duration: "2 Nights / 3 Days",
    validUntil: "Dec 31, 2026",
    tag: "Hot Deal",
    category: "couples",
    includes: [
      "Zenana Garden Room with balcony",
      "Rose petal bath on arrival",
      "Couple's yoga at sunrise",
      "Dinner for two at Durbar",
      "Late check-out until 3 PM",
      "Complimentary bottle of wine",
    ],
  },
  {
    id: "anniversary-special",
    title: "Anniversary Celebration",
    subtitle: "Mark another year of love in royal style",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800",
    discount: "18% OFF",
    originalPrice: 42000,
    price: 34440,
    duration: "2 Nights / 3 Days",
    validUntil: "Dec 31, 2026",
    tag: "New",
    category: "couples",
    includes: [
      "Palace Courtyard Suite upgrade",
      "Anniversary cake & decoration",
      "Couple's Ayurvedic spa session",
      "Private candlelight dinner",
      "Professional couple photo session",
      "Personalised gift from the hotel",
    ],
  },

  /* ═══════════════ WEDDINGS ═══════════════ */
  {
    id: "royal-wedding",
    title: "Royal Palace Wedding",
    subtitle: "Your dream wedding in a real palace",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    discount: "Custom Quote",
    originalPrice: 1500000,
    price: 1200000,
    duration: "3 Days / 2 Nights",
    validUntil: "Dec 31, 2026",
    tag: "Exclusive",
    category: "wedding",
    featured: true,
    includes: [
      "Sheesh Mahal Ballroom (500 guests)",
      "Royal décor with flowers & lights",
      "Bridal suite + 10 premium rooms",
      "Multi-cuisine banquet for all guests",
      "Mehendi & sangeet evening included",
      "Event coordinator & photography team",
    ],
  },
  {
    id: "intimate-wedding",
    title: "Royal Close-Knit Wedding",
    subtitle: "An exclusive celebration for your nearest & dearest",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    discount: "15% OFF",
    originalPrice: 500000,
    price: 425000,
    duration: "2 Days / 1 Night",
    validUntil: "Dec 31, 2026",
    tag: "New",
    category: "wedding",
    includes: [
      "Palace courtyard venue (up to 100 guests)",
      "Elegant floral decoration & mandap",
      "5 premium rooms for guests",
      "Cocktail + dinner service",
      "Live classical musician",
      "Dedicated wedding planner",
    ],
  },
  {
    id: "destination-wedding",
    title: "Destination Wedding Week",
    subtitle: "A week-long royal wedding celebration",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800",
    discount: "20% OFF",
    originalPrice: 2500000,
    price: 2000000,
    duration: "5 Days / 4 Nights",
    validUntil: "Dec 31, 2026",
    tag: "Premium",
    category: "wedding",
    includes: [
      "Full palace takeover for 5 days",
      "All 12 suites & rooms included",
      "Mehendi, haldi, sangeet & reception",
      "Celebrity chef curated menus",
      "Baraat with band & fireworks",
      "Drone + cinematic videography",
    ],
  },

  /* ═══════════════ FAMILY ═══════════════ */
  {
    id: "family-fun",
    title: "Royal Family Adventure",
    subtitle: "Create magical memories together",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
    discount: "30% OFF",
    originalPrice: 72000,
    price: 50400,
    duration: "4 Nights / 5 Days",
    validUntil: "Dec 31, 2026",
    tag: "Best Value",
    category: "family",
    featured: true,
    includes: [
      "Two interconnecting Heritage Rooms",
      "Kids activity program daily",
      "Family dining credits ₹8,000",
      "Heritage tour for the family",
      "Pool & spa access",
      "Babysitting service (4 hours)",
    ],
  },
  {
    id: "kids-summer-camp",
    title: "Little Maharaja Summer Camp",
    subtitle: "A royal summer vacation for your kids",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800",
    discount: "25% OFF",
    originalPrice: 48000,
    price: 36000,
    duration: "3 Nights / 4 Days",
    validUntil: "Jun 30, 2026",
    tag: "Seasonal",
    category: "family",
    includes: [
      "Royal Family Wing suite",
      "Kids' art, pottery & cooking classes",
      "Treasure hunt in the palace grounds",
      "Swimming & outdoor games daily",
      "Children's special menu every meal",
      "Certificate & royal gift for kids",
    ],
  },
  {
    id: "multi-gen-getaway",
    title: "Three-Generation Getaway",
    subtitle: "Grandparents, parents & kids — together",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800",
    discount: "35% OFF",
    originalPrice: 120000,
    price: 78000,
    duration: "4 Nights / 5 Days",
    validUntil: "Dec 31, 2026",
    tag: "Best Value",
    category: "family",
    includes: [
      "3 interconnecting rooms / family wing",
      "Heritage walking tour for all ages",
      "Cooking class — Rajasthani cuisine",
      "Evening puppet show & folk dance",
      "Senior-friendly spa treatments",
      "Family portrait session",
    ],
  },

  /* ═══════════════ FESTIVALS ═══════════════ */
  {
    id: "diwali-celebration",
    title: "Diwali at the Palace",
    subtitle: "Festival of lights in royal grandeur",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800",
    discount: "20% OFF",
    originalPrice: 65000,
    price: 52000,
    duration: "3 Nights / 4 Days",
    validUntil: "Nov 15, 2026",
    tag: "Festival Special",
    category: "festival",
    featured: true,
    includes: [
      "Maharaja Suite with Diwali décor",
      "Palace-wide diya & rangoli decoration",
      "Grand Diwali dinner & puja ceremony",
      "Fireworks viewing from rooftop",
      "Traditional Indian sweets hamper",
      "Ethnic outfit for Diwali night",
    ],
  },
  {
    id: "holi-splash",
    title: "Holi — Festival of Colours",
    subtitle: "Play Holi like the royals once did",
    image: "https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?w=800",
    discount: "22% OFF",
    originalPrice: 38000,
    price: 29640,
    duration: "2 Nights / 3 Days",
    validUntil: "Mar 31, 2026",
    tag: "Limited",
    category: "festival",
    includes: [
      "Royal Heritage Room",
      "Organic colour Holi celebration",
      "Live dhol music & dance",
      "Thandai & traditional Holi feast",
      "Post-Holi spa recovery session",
      "Festival dress & accessories",
    ],
  },
  {
    id: "navratri-garba",
    title: "Navratri Garba Nights",
    subtitle: "9 nights of dance, devotion & celebration",
    image: "https://images.unsplash.com/photo-1545431781-3e1b506e9a37?w=800",
    discount: "15% OFF",
    originalPrice: 45000,
    price: 38250,
    duration: "3 Nights",
    validUntil: "Oct 31, 2026",
    tag: "Festival Special",
    category: "festival",
    includes: [
      "Palace Courtyard Suite",
      "Live Garba & Dandiya every night",
      "Traditional Gujarati & Rajasthani feast",
      "Chaniya choli / kurta for one night",
      "Mehendi artist session",
      "Complimentary Navratri thali tasting",
    ],
  },
  {
    id: "christmas-nye",
    title: "Christmas & New Year Gala",
    subtitle: "Ring in the new year at the palace",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
    discount: "18% OFF",
    originalPrice: 85000,
    price: 69700,
    duration: "3 Nights (30 Dec – 2 Jan)",
    validUntil: "Dec 25, 2026",
    tag: "Premium",
    category: "festival",
    includes: [
      "Sheesh Mahal Suite upgrade",
      "Christmas Eve dinner & carols",
      "NYE gala — 5-course dinner & DJ",
      "Champagne toast at midnight",
      "New Year brunch with live music",
      "Sparkler & lantern release ceremony",
    ],
  },

  /* ═══════════════ SEASONAL ═══════════════ */
  {
    id: "monsoon-magic",
    title: "Monsoon Palace Romance",
    subtitle: "Rain-kissed romance in Rajasthan",
    image: "https://images.unsplash.com/photo-1428592953211-077101b2021b?w=800",
    discount: "35% OFF",
    originalPrice: 40000,
    price: 26000,
    duration: "3 Nights / 4 Days",
    validUntil: "Sep 30, 2026",
    tag: "Hot Deal",
    category: "seasonal",
    includes: [
      "Hawa Mahal Room with rain views",
      "Chai & pakora tea-time daily",
      "Monsoon nature walk with guide",
      "Spa rain therapy treatment",
      "Candlelight dinner in rain pavilion",
      "Complimentary umbrella & rain gear",
    ],
  },
  {
    id: "winter-royalty",
    title: "Winter Heritage Experience",
    subtitle: "Crisp mornings, warm fires, royal afternoons",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    discount: "25% OFF",
    originalPrice: 55000,
    price: 41250,
    duration: "3 Nights / 4 Days",
    validUntil: "Feb 28, 2026",
    tag: "Seasonal",
    category: "seasonal",
    includes: [
      "Peacock Pavilion Suite with fireplace",
      "Heritage bonfire evening with folk music",
      "Hot air balloon sunrise ride",
      "Winter harvest dining experience",
      "Guided Aravalli morning trek",
      "Royal shawl gift on departure",
    ],
  },
  {
    id: "summer-splash",
    title: "Royal Summer Splash",
    subtitle: "Beat the heat in palatial style",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
    discount: "40% OFF",
    originalPrice: 50000,
    price: 30000,
    duration: "3 Nights / 4 Days",
    validUntil: "Jun 30, 2026",
    tag: "Best Value",
    category: "seasonal",
    includes: [
      "Any suite (AC guarantee 18°C!)",
      "Unlimited pool & waterpark access",
      "Evening cocktails at Akaash Terrace",
      "Ice cream parlour for kids",
      "Night palace tour with stargazing",
      "Complimentary early check-in",
    ],
  },

  /* ═══════════════ WELLNESS ═══════════════ */
  {
    id: "wellness-detox",
    title: "Ayurvedic Wellness Retreat",
    subtitle: "Ancient healing in modern luxury",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800",
    discount: "20% OFF",
    originalPrice: 55000,
    price: 44000,
    duration: "5 Nights / 6 Days",
    validUntil: "Dec 31, 2026",
    tag: "Trending",
    category: "wellness",
    includes: [
      "Zenana Garden Room",
      "Daily Ayurvedic consultation",
      "5 spa treatments of choice",
      "Yoga & meditation sessions",
      "Healthy gourmet meal plan",
      "Wellness kit to take home",
    ],
  },
  {
    id: "digital-detox",
    title: "Digital Detox Escape",
    subtitle: "Unplug, unwind, reconnect with yourself",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    discount: "22% OFF",
    originalPrice: 42000,
    price: 32760,
    duration: "3 Nights / 4 Days",
    validUntil: "Dec 31, 2026",
    tag: "New",
    category: "wellness",
    includes: [
      "Zenana Retreat room (no TV!)",
      "Phone/laptop safe-keep locker",
      "Twice-daily yoga & pranayama",
      "Nature walks & garden therapy",
      "Journaling & mindfulness workshop",
      "Herbal detox meal plan",
    ],
  },

  /* ═══════════════ EVENTS & CELEBRATIONS ═══════════════ */
  {
    id: "celebration-package",
    title: "Birthday Celebration Royale",
    subtitle: "Birthdays deserve a palace-sized party",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
    discount: "15% OFF",
    originalPrice: 45000,
    price: 38250,
    duration: "2 Nights / 3 Days",
    validUntil: "Dec 31, 2026",
    tag: "Popular",
    category: "events",
    includes: [
      "Palace Courtyard Suite",
      "Custom celebration cake (2 kg)",
      "Room balloon & flower decoration",
      "Dining credit ₹5,000",
      "Complimentary champagne bottle",
      "Professional photo session (30 min)",
    ],
  },
  {
    id: "milestone-anniversary",
    title: "Milestone Anniversary Gala",
    subtitle: "25th, 50th or any grand milestone",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800",
    discount: "20% OFF",
    originalPrice: 90000,
    price: 72000,
    duration: "2 Nights / 3 Days",
    validUntil: "Dec 31, 2026",
    tag: "Premium",
    category: "events",
    includes: [
      "Sheesh Mahal Suite",
      "Private dining hall for up to 50 guests",
      "Custom décor theme of your choice",
      "Live band or DJ for the evening",
      "3-tier celebration cake",
      "Photo & video documentation",
    ],
  },
  {
    id: "corporate-retreat",
    title: "Corporate Royal Retreat",
    subtitle: "Team building in palatial surroundings",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800",
    discount: "25% OFF",
    originalPrice: 180000,
    price: 135000,
    duration: "2 Nights / 3 Days (20 pax)",
    validUntil: "Dec 31, 2026",
    tag: "Corporate",
    category: "events",
    includes: [
      "10 premium rooms (twin sharing)",
      "Conference hall with full AV setup",
      "Team building activities in palace grounds",
      "Gala dinner with entertainment",
      "All meals & coffee breaks",
      "Dedicated event coordinator",
    ],
  },
  {
    id: "baby-shower",
    title: "Royal Baby Shower",
    subtitle: "Celebrate the little one on the way",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800",
    discount: "15% OFF",
    originalPrice: 55000,
    price: 46750,
    duration: "1 Night / 2 Days",
    validUntil: "Dec 31, 2026",
    tag: "New",
    category: "events",
    includes: [
      "Durbar Hall private event (50 guests)",
      "Custom theme & balloon decoration",
      "High tea & finger food service",
      "Gender reveal setup (optional)",
      "Mother-to-be spa pampering",
      "Gift hamper for parents",
    ],
  },

  /* ═══════════════ EVERGREEN ═══════════════ */
  {
    id: "weekend-retreat",
    title: "Weekend Royal Retreat",
    subtitle: "A palatial weekend to reset and recharge",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    discount: "20% OFF",
    originalPrice: 29900,
    price: 23920,
    duration: "2 Nights / 3 Days",
    validUntil: "Dec 31, 2026",
    tag: "Hot Deal",
    category: "seasonal",
    includes: [
      "Royal Heritage Room",
      "Daily breakfast & evening chai",
      "One spa session per guest",
      "Heritage walk tour",
      "Late check-out until 2 PM",
    ],
  },
  {
    id: "long-stay",
    title: "Extended Stay Privilege",
    subtitle: "Make The Rajmahal your second home",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
    discount: "40% OFF",
    originalPrice: 149000,
    price: 89400,
    duration: "7+ Nights",
    validUntil: "Dec 31, 2026",
    tag: "Exclusive",
    category: "events",
    includes: [
      "Any room category",
      "Daily housekeeping & laundry",
      "Complimentary breakfast & dinner",
      "Weekly spa treatment",
      "Airport transfer (return)",
      "Dedicated concierge",
    ],
  },
];

const TAG_COLORS = {
  "Most Popular": "bg-crimson-700 text-marble-50",
  "Hot Deal": "bg-saffron-500 text-midnight-900",
  "New": "bg-peacock-700 text-marble-50",
  "Best Value": "bg-gold-500 text-midnight-900",
  "Trending": "bg-purple-600 text-marble-50",
  "Exclusive": "bg-midnight-800 text-gold-400",
  "Festival Special": "bg-rose-600 text-marble-50",
  "Seasonal": "bg-sky-600 text-marble-50",
  "Premium": "bg-violet-700 text-marble-50",
  "Limited": "bg-amber-600 text-midnight-900",
  "Popular": "bg-crimson-600 text-marble-50",
  "Corporate": "bg-slate-700 text-marble-50",
};

export default function OffersPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAllOffers, setShowAllOffers] = useState(false);

  const filtered = activeCategory === "all"
    ? OFFERS
    : OFFERS.filter((o) => o.category === activeCategory);

  /* Show 8 initially, then all */
  const displayed = showAllOffers ? filtered : filtered.slice(0, 8);
  const hasMore = filtered.length > 8 && !showAllOffers;

  /* Featured offer = first one with featured flag in the active selection */
  const featuredOffer = filtered.find((o) => o.featured) || filtered[0];

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">Royal Privileges</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Special Offers & Packages</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            {OFFERS.length} curated experiences across weddings, festivals, family holidays, romantic escapes, and more — each designed for unforgettable moments at The Rajmahal Grand.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-marble-200 shadow-sm">
        <div className="royal-container py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {OFFER_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const count = cat.id === "all" ? OFFERS.length : OFFERS.filter((o) => o.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setShowAllOffers(false); }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-heading whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    activeCategory === cat.id
                      ? "bg-crimson-700 text-marble-50 shadow-lg shadow-crimson-700/20"
                      : "bg-marble-100 text-marble-600 hover:bg-marble-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat.id
                      ? "bg-marble-50/20 text-marble-50"
                      : "bg-marble-200 text-marble-500"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Offer Banner */}
      {featuredOffer && (
        <section className="royal-container pt-12 pb-4">
          <div className="relative rounded-2xl overflow-hidden group">
            <div className="absolute inset-0">
              <img
                src={featuredOffer.image}
                alt={featuredOffer.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight-950/90 via-midnight-950/70 to-midnight-950/30" />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 p-8 sm:p-10 lg:p-14">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-gold-400 text-midnight-900 text-xs font-heading flex items-center gap-1">
                    <Crown className="w-3 h-3" /> Featured Offer
                  </span>
                  <span className="px-3 py-1 rounded-full bg-crimson-600 text-marble-50 text-xs font-heading">
                    {featuredOffer.discount}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-marble-50 mb-2">{featuredOffer.title}</h2>
                <p className="text-marble-300 font-body text-base mb-5">{featuredOffer.subtitle}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {featuredOffer.includes.slice(0, 4).map((item) => (
                    <span key={item} className="flex items-center gap-1.5 text-marble-200 text-xs font-body bg-marble-50/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <Check className="w-3 h-3 text-gold-400" />
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <div>
                    <span className="text-marble-400 line-through text-sm font-body">₹{formatINR(featuredOffer.originalPrice)}</span>
                    <span className="text-3xl font-display text-gold-400 ml-2">₹{formatINR(featuredOffer.price)}</span>
                  </div>
                  <Link href={`/booking?package=${featuredOffer.id}`}>
                    <button className="group/btn flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-midnight-900 px-6 py-3 rounded-full font-heading text-sm transition-all hover:shadow-lg hover:shadow-gold-400/30 hover:scale-105 active:scale-95">
                      Book This Package
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:flex flex-col items-center gap-3 text-center bg-midnight-950/50 backdrop-blur-sm rounded-xl px-6 py-5 border border-marble-50/10">
                <Clock className="w-5 h-5 text-gold-400" />
                <p className="text-marble-50 font-heading text-sm">{featuredOffer.duration}</p>
                <p className="text-marble-400 text-xs font-body">Valid until {featuredOffer.validUntil}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Offers Grid */}
      <section className="royal-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayed.map((offer) => (
            <Card key={offer.id} className="border-marble-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:border-gold-300/50 flex flex-col">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/50 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-heading ${TAG_COLORS[offer.tag] || "bg-crimson-700 text-marble-50"}`}>
                    {offer.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-gold-400/90 backdrop-blur-sm text-midnight-900 text-[10px] font-heading font-bold">
                    {offer.discount}
                  </span>
                </div>
                {/* Duration badge at bottom of image */}
                <div className="absolute bottom-3 left-3">
                  <span className="flex items-center gap-1 bg-midnight-950/60 backdrop-blur-sm text-marble-50 text-[10px] font-body rounded-full px-2.5 py-1">
                    <Clock className="w-3 h-3" /> {offer.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-lg text-midnight-900 mb-0.5 group-hover:text-crimson-700 transition-colors">{offer.title}</h3>
                <p className="text-marble-500 text-xs font-body mb-4">{offer.subtitle}</p>

                {/* Includes */}
                <div className="grid grid-cols-1 gap-1.5 mb-5 flex-1">
                  {offer.includes.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs font-body text-midnight-700">
                      <Check className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-marble-200 mt-auto">
                  <div>
                    <span className="text-marble-400 line-through text-xs font-body">₹{formatINR(offer.originalPrice)}</span>
                    <div>
                      <span className="text-xl font-display text-crimson-700">₹{formatINR(offer.price)}</span>
                      <span className="text-marble-500 text-[10px] font-body ml-1">/ package</span>
                    </div>
                  </div>
                  <Link href={`/booking?package=${offer.id}`}>
                    <button className="flex items-center gap-1.5 bg-midnight-900 hover:bg-crimson-700 text-marble-50 px-4 py-2.5 rounded-lg font-heading text-xs transition-all hover:shadow-lg hover:scale-105 active:scale-95">
                      Book Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </Link>
                </div>

                {/* Valid until */}
                <p className="text-marble-400 text-[10px] font-body mt-2 flex items-center gap-1">
                  <CalendarDays className="w-3 h-3" /> Valid until {offer.validUntil}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Show More */}
        {hasMore && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAllOffers(true)}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-crimson-700 text-crimson-700 font-heading text-sm hover:bg-crimson-700 hover:text-marble-50 transition-all duration-300 hover:shadow-lg"
            >
              Show All {filtered.length} Offers
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* No Results */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Gift className="w-12 h-12 text-marble-300 mx-auto mb-4" />
            <p className="text-marble-500 font-heading text-lg">No offers in this category yet</p>
            <p className="text-marble-400 text-sm font-body mt-1">Check back soon or explore other categories</p>
          </div>
        )}
      </section>

      {/* Quick Stats */}
      <section className="bg-midnight-950 py-12">
        <div className="royal-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: `${OFFERS.length}+`, label: "Exclusive Packages", icon: Gift },
              { value: "40%", label: "Maximum Savings", icon: Ticket },
              { value: "8", label: "Categories", icon: Sparkles },
              { value: "365", label: "Days of Offers", icon: CalendarDays },
            ].map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div key={stat.label} className="group">
                  <StatIcon className="w-6 h-6 text-gold-400/60 mx-auto mb-2 group-hover:text-gold-400 transition-colors" />
                  <p className="font-display text-3xl text-gold-400 mb-1">{stat.value}</p>
                  <p className="text-marble-400 text-sm font-body">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-crimson-800 via-crimson-900 to-midnight-950 py-16 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold-400/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-crimson-400/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <div className="royal-container text-center relative z-10">
          <p className="text-gold-400/80 font-heading text-xs sm:text-sm uppercase tracking-[0.3em] mb-3">Can&apos;t find what you need?</p>
          <h2 className="font-display text-3xl sm:text-4xl text-marble-50 mb-3">Create Your Bespoke Package</h2>
          <p className="text-marble-300/90 font-body max-w-lg mx-auto mb-8 text-sm sm:text-base leading-relaxed">
            Our concierge team will craft a custom experience tailored to your vision, schedule, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading text-sm tracking-wide bg-gold-400 text-midnight-900 hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all duration-300">
                Speak to Concierge
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/rooms">
              <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading text-sm tracking-wide border-2 border-marble-50/30 text-marble-50 hover:bg-marble-50/10 hover:border-marble-50/50 transition-all duration-300">
                Browse All Rooms
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Terms Note */}
      <section className="bg-marble-100 py-10">
        <div className="royal-container text-center">
          <p className="text-marble-500 font-body text-xs max-w-2xl mx-auto leading-relaxed">
            * All prices are per package inclusive of taxes. Subject to availability. Blackout dates may apply during peak festival seasons.
            Packages can be customized — contact our reservations team for bespoke arrangements. Wedding packages require a minimum 3-month advance booking. Corporate rates available for groups of 10+.
          </p>
        </div>
      </section>
    </div>
  );
}
