"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  UtensilsCrossed, Clock, Star, Crown, Wine, Users, Flame,
  Leaf, ArrowRight, Music, ChefHat, Sparkles, GlassWater,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

/* ── Intersection Observer Hook ── */
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.unobserve(el); } },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, className = "", delay = 0, direction = "up" }) {
  const [ref, inView] = useInView();
  const dirs = { up: "translate-y-8", down: "-translate-y-8", left: "translate-x-8", right: "-translate-x-8", none: "translate-y-0" };
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${inView ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${dirs[direction]}`} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const MENU_HIGHLIGHTS = [
  { name: "Royal Thali Experience", desc: "A grand platter of 18 curated dishes — appetisers, mains, breads, chutneys, and desserts from royal Rajasthani kitchens.", price: "₹4,500", tag: "Signature" },
  { name: "Maharaja's Feast", desc: "Seven-course tasting menu inspired by palace banquets of the Mughal era, paired with premium Indian wines.", price: "₹6,800", tag: "Chef's Table" },
  { name: "Tandoor Nights", desc: "Live charcoal grill experience — succulent kebabs, naan breads, and smoky flavours prepared tableside.", price: "₹3,200", tag: "Popular" },
  { name: "Vegan Royal Spread", desc: "Plant-based luxury — heritage recipes reimagined with organic, locally sourced ingredients.", price: "₹2,800", tag: "Vegetarian" },
  { name: "Seafood Durbar", desc: "Coastal treasures prepared with royal spice blends — lobster, tiger prawns, and pomfret.", price: "₹5,500", tag: "Premium" },
  { name: "Sunset High Tea", desc: "Dainty sandwiches, warm scones, Indian mithai, and Darjeeling first-flush tea served on fine bone china.", price: "₹1,800", tag: "Afternoon" },
];

const FEATURES = [
  { icon: ChefHat, title: "Award-Winning Chefs", desc: "Culinary masters trained in Michelin-starred kitchens, specialising in royal Indian cuisine." },
  { icon: Wine, title: "Curated Wine Cellar", desc: "Over 200 labels from Napa Valley, Bordeaux, and India's finest vineyards." },
  { icon: Music, title: "Live Classical Music", desc: "Sitar and tabla performances every evening, creating an authentic palace ambiance." },
  { icon: Leaf, title: "Farm-to-Table Fresh", desc: "Organic produce from our heritage kitchen garden, harvested daily for peak flavour." },
  { icon: Crown, title: "Private Dining Rooms", desc: "Intimate alcoves with personal butler service for celebrations and business dinners." },
  { icon: GlassWater, title: "Signature Cocktails", desc: "Mixologists craft bespoke drinks infused with Indian botanicals and palace-era recipes." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80", alt: "Darbaar main dining hall" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", alt: "Royal thali platter" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80", alt: "Live music performance" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Private dining room" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", alt: "Chef preparing tandoor" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", alt: "Wine cellar collection" },
];

export default function DarbaarPage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Royal Court Dining ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Darbaar</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                Step into the grandeur of a royal court where every meal is a celebration. Our flagship restaurant serves heritage Indian cuisine amidst palatial splendour.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 7 AM – 11 PM</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-gold-400" /> 120 Seats</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.9 Rating</span>
                <span className="flex items-center gap-1.5"><UtensilsCrossed className="w-4 h-4 text-gold-400" /> Multi-Cuisine</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="royal-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Experience</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Where Cuisine Meets Royalty</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                Darbaar — meaning &quot;Royal Court&quot; — is the crown jewel of The Rajmahal Grand&apos;s culinary offerings. Set beneath a
                hand-painted ceiling of celestial motifs and lit by crystal chandeliers, the restaurant transports you to an era when
                dining was a grand affair of state.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                Our chefs draw from centuries-old palace recipes, using heirloom spice blends passed down through generations of royal cooks.
                Every dish tells a story — from the smoky tandoor kebabs to the delicate rosewater desserts.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "18+", label: "Signature Dishes" }, { num: "200+", label: "Wine Labels" }, { num: "4.9★", label: "Guest Rating" }].map((s) => (
                  <div key={s.label} className="text-center bg-marble-50 rounded-xl p-4 border border-marble-200">
                    <p className="font-display text-2xl text-crimson-700">{s.num}</p>
                    <p className="text-midnight-500 text-xs font-heading tracking-wider uppercase mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {GALLERY.slice(0, 4).map((img, i) => (
                  <div key={i} className={`rounded-2xl overflow-hidden shadow-lg ${i === 0 ? "col-span-2 h-56" : "h-40"}`}>
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-marble-50">
        <div className="royal-container">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">What Awaits You</p>
            <h2 className="font-display text-4xl text-midnight-950">The Darbaar Experience</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <FadeIn key={f.title} delay={i * 100}>
                  <div className="bg-white rounded-2xl p-6 border border-marble-200 shadow-sm hover:shadow-lg hover:border-gold-300 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-crimson-700/10 flex items-center justify-center mb-4 group-hover:bg-crimson-700 transition-colors">
                      <Icon className="w-6 h-6 text-crimson-700 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-heading font-semibold text-midnight-950 mb-2">{f.title}</h3>
                    <p className="text-midnight-500 font-body text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ From Our Kitchen ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Menu Highlights</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MENU_HIGHLIGHTS.map((item, i) => (
              <FadeIn key={item.name} delay={i * 80} className="flex">
                <div className="flex-1 bg-midnight-900/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 transition-all group flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-[10px] bg-gold-400/20 text-gold-400 px-2 py-0.5 rounded-full font-heading uppercase tracking-wider">
                        {item.tag}
                      </span>
                      <h3 className="font-heading font-semibold text-marble-50 text-lg mt-2">{item.name}</h3>
                    </div>
                    <span className="font-display text-gold-400 text-xl">{item.price}</span>
                  </div>
                  <p className="text-marble-400 font-body text-sm leading-relaxed flex-1">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Hours & Info */}
      <section className="py-20 bg-white">
        <div className="royal-container">
          <div className="max-w-4xl mx-auto">
            <FadeIn className="text-center mb-12">
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Plan Your Visit</p>
              <h2 className="font-display text-4xl text-midnight-950">Dining Information</h2>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {[
                  { label: "Breakfast", time: "7:00 AM \u2013 10:30 AM", note: "Buffet & \u00E0 la carte" },
                  { label: "Lunch", time: "12:30 PM \u2013 3:00 PM", note: "Set menus & thali" },
                  { label: "Dinner", time: "7:00 PM \u2013 11:00 PM", note: "Fine dining experience" },
                ].map((slot) => (
                  <div key={slot.label} className="bg-marble-50 rounded-2xl p-6 text-center border border-marble-200">
                    <p className="font-heading font-semibold text-crimson-700 text-lg mb-2">{slot.label}</p>
                    <p className="text-midnight-800 font-body font-medium text-base">{slot.time}</p>
                    <p className="text-midnight-400 font-body text-sm mt-2">{slot.note}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="bg-crimson-50 border border-crimson-200 rounded-2xl p-6 text-center">
                <p className="text-crimson-700 font-heading font-semibold mb-2">Dress Code: Smart Casual</p>
                <p className="text-midnight-600 font-body text-sm mb-1">Gentlemen: Collared shirts preferred. Ladies: Elegant attire.</p>
                <p className="text-midnight-400 font-body text-xs">Children welcome at breakfast & lunch. Dinner is 12+ only.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Reserve Your Table</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              Book ahead for the best experience. Private dining rooms available for parties of 8+.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking">
                <Button variant="default" size="lg">
                  Book a Table <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">Contact Concierge</Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
