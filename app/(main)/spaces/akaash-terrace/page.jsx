"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Wine, Clock, Star, Sunset, Music, ArrowRight,
  CloudSun, Flame, GlassWater, Sparkles, Eye, PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.unobserve(el); } },
      { threshold: 0.15 }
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

const COCKTAILS = [
  { name: "Maharaja's Sunset", desc: "Saffron-infused gin, blood orange, cardamom syrup, topped with edible gold leaf.", price: "₹1,200", tag: "Signature" },
  { name: "Palace Mule", desc: "Indian spiced vodka, house-made ginger beer, lime, copper mug served with masala peanuts.", price: "₹900", tag: "Popular" },
  { name: "Rose Garden Martini", desc: "Rose petal vodka, elderflower liqueur, lychee juice, garnished with a fresh rose.", price: "₹1,100", tag: "Floral" },
  { name: "Midnight in Jaipur", desc: "Barrel-aged whiskey, smoked maple, walnut bitters, torched orange peel.", price: "₹1,400", tag: "Premium" },
  { name: "Akaash Spritz", desc: "Prosecco, butterfly pea gin, tonic water — changes colour when lemon is added.", price: "₹950", tag: "Magical" },
  { name: "Virgin Zenith", desc: "Passion fruit, coconut cream, pineapple, turmeric, served in a brass cup.", price: "₹650", tag: "Non-Alcoholic" },
];

const FEATURES = [
  { icon: Eye, title: "360° Panoramic Views", desc: "The highest point of the palace — unobstructed views of the city skyline, Aravalli hills, and royal gardens." },
  { icon: Sunset, title: "Sunset Hour", desc: "Arrive at golden hour for the most magical experience — the city bathes in amber light." },
  { icon: Music, title: "Live DJ & Performances", desc: "Resident DJ Thursday–Saturday. Live jazz Sunday evenings. Acoustic sets on weekdays." },
  { icon: Flame, title: "Fire Pit Lounge", desc: "Intimate fire pit seating for cool evenings with blankets and premium shisha." },
  { icon: GlassWater, title: "Craft Mixology", desc: "Our mixologists create bespoke cocktails with local botanicals and palace-era recipes." },
  { icon: PartyPopper, title: "Private Events", desc: "Reserve the entire terrace for milestone celebrations — up to 80 guests under the stars." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80", alt: "Akaash Terrace rooftop bar" },
  { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80", alt: "Signature cocktails" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80", alt: "Sunset view from terrace" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Terrace food platter" },
];

export default function AkaashTerracePage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Sky Terrace ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Akaash Terrace</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                Elevated luxury above the palace rooftops. Craft cocktails, panoramic sunsets, and starlit evenings — the crown of The Rajmahal Grand.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 5 PM – 1 AM</span>
                <span className="flex items-center gap-1.5"><CloudSun className="w-4 h-4 text-gold-400" /> Open Air</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.8 Rating</span>
                <span className="flex items-center gap-1.5"><Wine className="w-4 h-4 text-gold-400" /> Cocktail Bar</span>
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
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Vibe</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Where Sky Meets Royalty</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                Akaash Terrace — &quot;Sky Terrace&quot; — crowns the palace at its highest point, offering unmatched 360° views of the city
                skyline and the distant Aravalli hills. By sunset, the terrace transforms into a glowing sanctuary of warmth,
                music, and craft mixology.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                Whether you&apos;re sipping a saffron-infused cocktail at golden hour or dancing under the stars to live jazz,
                Akaash Terrace is where memories are made. No visit to The Rajmahal Grand is complete without an evening here.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "360°", label: "Panoramic Views" }, { num: "50+", label: "Cocktail Menu" }, { num: "#1", label: "Rooftop Bar" }].map((s) => (
                  <div key={s.label} className="text-center bg-marble-50 rounded-xl p-4 border border-marble-200">
                    <p className="font-display text-2xl text-crimson-700">{s.num}</p>
                    <p className="text-midnight-500 text-xs font-heading tracking-wider uppercase mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {GALLERY.map((img, i) => (
                  <div key={i} className={`rounded-2xl overflow-hidden shadow-lg ${i === 0 ? "col-span-2 h-56" : "h-40"}`}>
                    <Image src={img.src} alt={img.alt} width={600} height={400} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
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
            <h2 className="font-display text-4xl text-midnight-950">The Akaash Experience</h2>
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

      {/* Cocktail Menu */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Cocktail Menu ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Signature Drinks</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COCKTAILS.map((item, i) => (
              <FadeIn key={item.name} delay={i * 80}>
                <div className="bg-midnight-900/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-[10px] bg-gold-400/20 text-gold-400 px-2 py-0.5 rounded-full font-heading uppercase tracking-wider">{item.tag}</span>
                      <h3 className="font-heading font-semibold text-marble-50 text-lg mt-2">{item.name}</h3>
                    </div>
                    <span className="font-display text-gold-400 text-xl">{item.price}</span>
                  </div>
                  <p className="text-marble-400 font-body text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule & Info */}
      <section className="py-20 bg-white">
        <div className="royal-container max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Weekly Schedule</p>
            <h2 className="font-display text-4xl text-midnight-950">What&apos;s On</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { day: "Mon – Wed", event: "Acoustic Chill", desc: "Live acoustic guitar, relaxed vibes" },
                { day: "Thursday", event: "Ladies' Night", desc: "Complimentary cocktail for ladies" },
                { day: "Fri – Sat", event: "DJ Nights", desc: "Resident DJ, dancing under the stars" },
                { day: "Sunday", event: "Jazz Brunch", desc: "Live jazz band, champagne brunch" },
              ].map((slot) => (
                <div key={slot.day} className="bg-marble-50 rounded-2xl p-5 border border-marble-200">
                  <p className="font-heading font-semibold text-crimson-700 mb-0.5">{slot.day}</p>
                  <p className="text-midnight-800 font-body font-medium">{slot.event}</p>
                  <p className="text-midnight-400 font-body text-sm">{slot.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="bg-crimson-50 border border-crimson-200 rounded-2xl p-6 text-center">
              <p className="text-crimson-700 font-heading font-semibold mb-2">Smart Casual Dress Code • Ages 21+</p>
              <p className="text-midnight-600 font-body text-sm">Weather permitting — indoor lounge available during rain. Last order 12:30 AM.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Reserve Your Spot in the Sky</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              Walk-ins welcome, but reservations guarantee the best sunset seats. Private events available.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking"><Button variant="default" size="lg">Reserve a Table <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              <Link href="/contact"><Button variant="outline" size="lg">Private Events</Button></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
