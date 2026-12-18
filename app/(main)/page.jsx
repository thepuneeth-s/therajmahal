"use client";

import HeroSection from "@/components/home/HeroSection";
import FeaturedRooms from "@/components/home/FeaturedRooms";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import OffersSection from "@/components/home/OffersSection";
import LocationMap from "@/components/home/LocationMap";
import { FadeIn, ScaleIn, AnimatedCounter } from "@/components/ui/ScrollAnimations";
import Link from "next/link";
import { Crown, Shield, Sparkles, Clock, Award, Gem, Heart, Users, PartyPopper, ArrowRight, Lock, UtensilsCrossed, ThumbsUp, HandHeart, Star, CalendarHeart, Flame, Leaf, Wind, Dumbbell, Waves, Coffee } from "lucide-react";

/* ── Legacy Section ─────────────────────────── */
function LegacySection() {
  return (
    <section className="royal-section bg-white relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-marble-100 to-transparent pointer-events-none" />
      <div className="royal-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <FadeIn direction="left">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="h-[500px] bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80')`,
                }}
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 right-0 rounded-2xl bg-crimson-700 p-6 text-marble-50 shadow-2xl max-w-[220px] sm:-right-6">
              <p className="font-display text-4xl text-gold-400 mb-1">25+</p>
              <p className="font-heading text-sm tracking-wider">Years of Royal Hospitality</p>
            </div>
          </div>
          </FadeIn>

          {/* Content Side */}
          <FadeIn direction="right" delay={200}>
          <div>
            <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
              ✦ Our Legacy ✦
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-6">
              The Story of Rajmahal
            </h2>
            <div className="w-16 h-0.5 bg-gold-400 mb-8" />

            <div className="space-y-4 font-body text-midnight-600 text-lg leading-relaxed">
              <p>
                Born from the dreams of preserving India&apos;s royal heritage, The Rajmahal Grand
                Hotels stands as a living testament to the grandeur of Mughal-Rajput architecture
                and the warmth of Indian hospitality.
              </p>
              <p>
                Every corridor whispers stories of maharajas, every room is a canvas of
                centuries-old craftsmanship, and every meal at Darbaar is a royal feast
                recreated from palace kitchens.
              </p>
              <p>
                We don&apos;t just offer luxury — we offer a journey back in time,
                where you are the king and every wish is our command.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { value: "500+", label: "Royal Guests Monthly" },
                { value: "98%", label: "Guest Satisfaction" },
                { value: "15+", label: "Travel Awards" },
              ].map((stat, idx) => (
                <ScaleIn key={stat.label} delay={300 + idx * 150}>
                <div className="text-center">
                  <p className="font-display text-2xl text-crimson-700">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-midnight-500 text-xs font-heading tracking-wider mt-1">
                    {stat.label}
                  </p>
                </div>
                </ScaleIn>
              ))}
            </div>
          </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ── Why Choose Us ───────────────────────────── */

/* ── Royal Spaces ────────────────────────────── */
function RoyalSpaces() {
  const spaces = [
    {
      name: "Darbaar",
      meaning: "Royal Court Dining",
      slug: "darbaar",
      icon: Flame,
      desc: "Where royal recipes meet contemporary artistry — savour regal Indian cuisine in a dining hall fit for emperors.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      accent: "from-crimson-700 to-crimson-900",
      tag: "Fine Dining",
    },
    {
      name: "Sukoon Mahal",
      meaning: "Palace of Peace",
      slug: "sukoon-mahal",
      icon: Leaf,
      desc: "Ancient Ayurvedic wellness rituals, royal massages, and holistic treatments in a serene palace sanctuary.",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      accent: "from-peacock-600 to-peacock-800",
      tag: "Spa & Wellness",
    },
    {
      name: "Akaash Terrace",
      meaning: "Sky Terrace",
      slug: "akaash-terrace",
      icon: Wind,
      desc: "Craft cocktails and panoramic sunset views from our rooftop bar — where the sky meets the palace.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
      accent: "from-blue-600 to-indigo-800",
      tag: "Rooftop Bar",
    },
    {
      name: "Shakti Center",
      meaning: "Power & Strength",
      slug: "shakti-center",
      icon: Dumbbell,
      desc: "State-of-the-art fitness centre with personal trainers, yoga studio, and combat zone in 3,000 sq ft of power.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
      accent: "from-saffron-500 to-saffron-700",
      tag: "Fitness & Yoga",
    },
    {
      name: "Amrit Kund",
      meaning: "Pool of Nectar",
      slug: "amrit-kund",
      icon: Waves,
      desc: "A palace pool complex with infinity edges, luxury cabanas, vitality jacuzzi, and moonlit evening swims.",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      accent: "from-cyan-500 to-teal-700",
      tag: "Pool Complex",
    },
    {
      name: "Divan-e-Aam",
      meaning: "Hall of the People",
      slug: "divan-e-aam",
      icon: Coffee,
      desc: "The social heart of the palace — grand lobby lounge with afternoon tea, live piano, and heritage library.",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      accent: "from-amber-600 to-amber-800",
      tag: "Lobby Lounge",
    },
  ];

  return (
    <section className="royal-section bg-midnight-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "radial-gradient(circle at 25% 25%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 75% 75%, #D4AF37 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-crimson-700/5 rounded-full blur-[120px]" />

      <div className="royal-container relative z-10">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-400 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Signature Venues ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-marble-50 mt-3 mb-4">
            Royal Spaces
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold-400/40" />
            <div className="w-2 h-2 rounded-full bg-gold-400" />
            <div className="w-12 h-px bg-gold-400/40" />
          </div>
          <p className="font-body text-marble-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Every corner of The Rajmahal Grand tells a story. Explore our six signature spaces —
            each a masterpiece of Indian heritage, designed for unforgettable moments.
          </p>
        </FadeIn>

        {/* Spaces Grid — Featured + Regular */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces.map((space, i) => {
            const Icon = space.icon;
            const isFeatured = i < 2;
            return (
              <ScaleIn key={space.slug} delay={i * 100}>
              <Link
                href={`/spaces/${space.slug}`}
                className={`group block ${isFeatured ? "lg:col-span-1 lg:row-span-1" : ""}`}
              >
                <div className="relative h-[380px] rounded-2xl overflow-hidden border border-gold-400/10 hover:border-gold-400/30 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-gold-400/10">
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    style={{ backgroundImage: `url('${space.image}')` }}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Tag badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${space.accent} text-white text-xs font-heading tracking-wider uppercase shadow-lg`}>
                      <Icon className="w-3.5 h-3.5" />
                      {space.tag}
                    </span>
                  </div>

                  {/* Arrow indicator */}
                  <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-gold-400" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    {/* Decorative line */}
                    <div className="w-8 h-0.5 bg-gold-400 mb-4 group-hover:w-16 transition-all duration-500" />

                    <div className="flex items-baseline gap-3 mb-2">
                      <h3 className="font-display text-2xl md:text-3xl text-marble-50 group-hover:text-gold-400 transition-colors duration-300">
                        {space.name}
                      </h3>
                    </div>
                    <p className="font-heading text-gold-400/80 text-xs tracking-[0.2em] uppercase mb-3">
                      — {space.meaning}
                    </p>
                    <p className="font-body text-marble-300 text-sm leading-relaxed line-clamp-2 group-hover:text-marble-200 transition-colors">
                      {space.desc}
                    </p>

                    {/* Explore link */}
                    <div className="flex items-center gap-2 mt-4 text-gold-400 font-heading text-xs tracking-widest uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
                      Explore Space
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
              </ScaleIn>
            );
          })}
        </div>

        {/* Bottom Quote */}
        <FadeIn delay={600} className="text-center mt-14">
          <p className="font-script text-gold-400/60 text-lg">&quot;Every space, a palace within&quot;</p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Why Choose Us (original) ────────────────── */
function WhyChooseUs() {
  const reasons = [
    { icon: Crown, title: "Royal Treatment", desc: "Every guest treated as Maharaja — personal butlers, welcome rituals, and bespoke royal experiences at every touchpoint.", accent: "crimson" },
    { icon: Shield, title: "Heritage Authenticity", desc: "Real Indian palace architecture with hand-carved stonework, silk furnishings, and centuries-old artisan traditions.", accent: "gold" },
    { icon: UtensilsCrossed, title: "World-Class Cuisine", desc: "Royal recipes from Mughal palace kitchens, farm-to-table freshness, and curated wine pairings by India's finest chefs.", accent: "saffron" },
    { icon: Lock, title: "Privacy & Discretion", desc: "Complete guest confidentiality with private check-ins, secluded suites, and discreet staff trained in the art of invisible service.", accent: "midnight" },
    { icon: PartyPopper, title: "Private Events", desc: "From intimate celebrations to grand royal weddings — exclusive venues, bespoke planning, and unforgettable moments.", accent: "crimson" },
    { icon: HandHeart, title: "Respectful Service", desc: "Our staff honours every guest with warmth, cultural sensitivity, and the gracious hospitality of Indian tradition.", accent: "gold" },
    { icon: Clock, title: "24/7 Concierge", desc: "From midnight cravings to surprise celebrations — our concierge team is always at your service, day or night.", accent: "saffron" },
    { icon: ThumbsUp, title: "Guest Satisfaction", desc: "98% guest satisfaction rate with personalised attention to every detail — because your comfort is our highest honour.", accent: "midnight" },
    { icon: Gem, title: "Ayurvedic Wellness", desc: "Ancient healing treatments at Sukoon Mahal — royal wellness rituals for body, mind & soul.", accent: "crimson" },
    { icon: Award, title: "Award Winning", desc: "Recognized by TripAdvisor, Condé Nast Traveller, and India's Ministry of Tourism for excellence.", accent: "gold" },
    { icon: Users, title: "Family Friendly", desc: "Kids' clubs, family suites, heritage nature trails, and curated experiences that create memories for all ages.", accent: "saffron" },
    { icon: Star, title: "Loyalty Rewards", desc: "Earn royal points on every stay — unlock suite upgrades, spa credits, and exclusive members-only experiences.", accent: "midnight" },
  ];

  const accentMap = {
    crimson: { bg: "bg-crimson-700/10", hoverBg: "bg-crimson-700", text: "text-crimson-700", hoverText: "text-gold-400", border: "border-crimson-700/20", glow: "group-hover:shadow-crimson-700/20" },
    gold: { bg: "bg-gold-400/10", hoverBg: "bg-gold-500", text: "text-gold-600", hoverText: "text-midnight-950", border: "border-gold-400/20", glow: "group-hover:shadow-gold-400/20" },
    saffron: { bg: "bg-saffron-400/10", hoverBg: "bg-saffron-500", text: "text-saffron-600", hoverText: "text-white", border: "border-saffron-400/20", glow: "group-hover:shadow-saffron-400/20" },
    midnight: { bg: "bg-midnight-950/10", hoverBg: "bg-midnight-950", text: "text-midnight-700", hoverText: "text-gold-400", border: "border-midnight-950/15", glow: "group-hover:shadow-midnight-950/20" },
  };

  return (
    <section className="royal-section bg-gradient-to-b from-marble-100 via-white to-marble-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-crimson-700/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="royal-container relative z-10">
        {/* Section Header */}
        <FadeIn className="text-center mb-6">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ The Rajmahal Promise ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            Why Choose Us
          </h2>
          <div className="royal-divider mb-6" />
          <p className="font-body text-midnight-500 text-lg max-w-3xl mx-auto leading-relaxed">
            At The Rajmahal Grand, every detail is crafted to honour our guests with the warmth of Indian royalty — 
            from world-class dining and private celebrations to discreet luxury and heartfelt service.
          </p>
        </FadeIn>

        {/* Stats Bar */}
        <FadeIn delay={200} className="flex flex-wrap justify-center gap-8 md:gap-16 mb-14 py-6">
          {[
            { value: "98%", label: "Guest Satisfaction" },
            { value: "50+", label: "Awards Won" },
            { value: "15K+", label: "Happy Guests" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-crimson-700 font-bold">{stat.value}</div>
              <div className="font-heading text-xs tracking-widest uppercase text-midnight-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </FadeIn>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            const a = accentMap[reason.accent];
            return (
              <ScaleIn key={reason.title} delay={idx * 80}>
              <div
                className={`bg-white rounded-2xl p-7 shadow-sm border ${a.border} hover:shadow-xl ${a.glow} hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden`}
              >
                {/* Hover accent line */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${a.hoverBg} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl`} />

                <div className={`w-14 h-14 ${a.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:${a.hoverBg} transition-colors duration-300`}>
                  <Icon className={`w-7 h-7 ${a.text} group-hover:${a.hoverText} transition-colors duration-300`} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-midnight-950 mb-2.5 group-hover:text-crimson-700 transition-colors">
                  {reason.title}
                </h3>
                <p className="font-body text-midnight-500 text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
              </ScaleIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Royal Bookings ──────────────────────────── */
function RoyalBookings() {
  const bookings = [
    {
      icon: Heart,
      title: "Couples & Love Memories",
      tagline: "An intimate retreat fit for royalty",
      description:
        "Candlelit dinners on palace terraces, private Ayurvedic spa rituals, and rose-petal suites — celebrate love the Rajmahal way.",
      highlights: ["Royal Heritage Suites", "Private candlelit dining", "Couples spa experiences"],
      image:
        "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
      href: "/couples",
      accent: "from-rose-500 to-crimson-700",
    },
    {
      icon: Users,
      title: "Family Holidays",
      tagline: "A palace adventure for the whole family",
      description:
        "Interconnecting palace rooms, supervised kids\u2019 clubs, poolside feasts, and royal adventures — memories that span generations.",
      highlights: ["Kids\u2019 activity club", "Family poolside dining", "Heritage nature trails"],
      image:
        "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=800&q=80",
      href: "/family",
      accent: "from-peacock-500 to-peacock-700",
    },
    {
      icon: PartyPopper,
      title: "Events & Celebrations",
      tagline: "Where milestones become legendary",
      description:
        "From grand palace weddings to royal corporate galas — multiple venue options, bespoke décor, and a team dedicated to perfection.",
      highlights: ["Royal weddings up to 500 guests", "Corporate retreat packages", "Dedicated event planners"],
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
      href: "/events",
      accent: "from-saffron-500 to-saffron-700",
    },
  ];

  return (
    <section className="royal-section bg-gradient-to-b from-marble-50 to-white relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%238B0000' fill-opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="royal-container relative z-10">
        {/* Section Header */}
        <FadeIn>
        <div className="text-center mb-16">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Curated Experiences ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            Royal Bookings
          </h2>
          <div className="royal-divider" />
          <p className="font-body text-midnight-500 text-lg max-w-2xl mx-auto mt-6">
            Whether it&apos;s a romantic escape, a family adventure, or a grand celebration — every experience at The Rajmahal is designed to be unforgettable.
          </p>
        </div>
        </FadeIn>

        {/* Booking Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {bookings.map((booking, idx) => {
            const Icon = booking.icon;
            return (
              <ScaleIn key={booking.title} delay={idx * 150}>
              <Link
                href={booking.href}
                className="group block"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-marble-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url('${booking.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/70 via-midnight-950/20 to-transparent" />
                    {/* Floating icon badge */}
                    <div
                      className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${booking.accent} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {/* Tagline on image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="font-script text-gold-300 text-lg">
                        {booking.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-midnight-950 mb-3 group-hover:text-crimson-700 transition-colors">
                      {booking.title}
                    </h3>
                    <p className="font-body text-midnight-500 text-sm leading-relaxed mb-5">
                      {booking.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-6">
                      {booking.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm font-body text-midnight-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-crimson-700 font-heading text-sm font-semibold tracking-wider group-hover:gap-3 transition-all">
                      Explore Package
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
              </ScaleIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Newsletter CTA ──────────────────────────── */
function NewsletterCTA() {
  return (
    <section className="py-20 bg-crimson-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L80 40L40 80L0 40z' fill='%23D4AF37' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }} />
      </div>
      <FadeIn>
      <div className="royal-container relative z-10 text-center">
        <div className="text-5xl mb-4">👑</div>
        <h2 className="font-display text-3xl md:text-4xl text-marble-50 mb-3">
          Join The Royal Circle
        </h2>
        <p className="font-body text-marble-200 text-lg mb-8 max-w-xl mx-auto">
          Subscribe to receive exclusive offers, royal event invitations,
          and early access to seasonal packages.
        </p>
        <ScaleIn delay={200}>
        <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Your email address"
            className="h-13 w-full min-w-0 flex-1 rounded-lg border border-marble-300/30 bg-white/10 px-6 font-body text-marble-50 placeholder:text-marble-400 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
          <button className="h-13 w-full shrink-0 rounded-lg bg-gold-400 px-6 font-heading font-semibold tracking-wider text-midnight-950 shadow-lg transition-colors hover:bg-gold-300 sm:w-auto sm:px-8">
            Subscribe
          </button>
        </div>
        </ScaleIn>
        <p className="text-marble-400 text-xs font-body mt-4">
          Join 2,500+ members of our royal circle. Unsubscribe anytime.
        </p>
      </div>
      </FadeIn>
    </section>
  );
}

/* ── Homepage ────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedRooms />
      <LegacySection />
      <AmenitiesSection />
      <WhyChooseUs />
      <OffersSection />
      <RoyalBookings />
      <RoyalSpaces />
      <ReviewsCarousel />
      <LocationMap />
      <NewsletterCTA />
    </>
  );
}
