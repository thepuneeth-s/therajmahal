"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Waves, Clock, Star, Sun, ArrowRight,
  Droplets, Umbrella, Shield, Sparkles, ThermometerSun, Baby, Moon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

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

const POOL_ZONES = [
  { name: "Infinity Pool", desc: "25-metre heated infinity pool with vanishing edge overlooking the palace gardens. Temperature-controlled year round.", size: "25m × 12m", temp: "28°C" },
  { name: "Vitality Jacuzzi", desc: "Hydrotherapy jets soothe muscles and restore energy — seats 8 guests in warm, bubbling bliss.", size: "4m × 4m", temp: "38°C" },
  { name: "Children's Splash Pool", desc: "Shallow, safe, and fun — water play features, gentle fountains, and soft-floored zone for little ones.", size: "8m × 5m", temp: "30°C" },
  { name: "Cold Plunge Pool", desc: "Invigorating cold dip for post-workout recovery — boosts circulation and wakes the senses.", size: "3m × 3m", temp: "12°C" },
];

const FEATURES = [
  { icon: ThermometerSun, title: "Temperature Controlled", desc: "All pools heated to perfect temperatures year-round — swim in comfort regardless of the season." },
  { icon: Umbrella, title: "Luxury Cabanas", desc: "Private poolside cabanas with ceiling fans, plush daybeds, and personal butler call button." },
  { icon: Droplets, title: "Ozone Purification", desc: "Chemical-free ozone water purification system — gentle on skin and eyes, safe for all ages." },
  { icon: Sun, title: "Poolside Dining", desc: "Full food & drink menu served to your lounger — fresh juices, cocktails, light bites, and grill platters." },
  { icon: Baby, title: "Family Friendly", desc: "Dedicated children&apos;s pool, trained lifeguards on duty 7 AM – 8 PM, floats and toys provided." },
  { icon: Moon, title: "Moonlit Swims", desc: "Evening underwater lighting creates a magical atmosphere — pool open until 10 PM." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80", alt: "Amrit Kund infinity pool" },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80", alt: "Swimming pool at sunset" },
  { src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80", alt: "Luxury poolside cabana" },
  { src: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80", alt: "Pool underwater view" },
];

export default function AmritKundPage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Pool of Nectar ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Amrit Kund</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                Dive into liquid luxury. Our palatial pool complex features a 25-metre infinity pool, vitality jacuzzi,
                private cabanas, and poolside dining — a tropical oasis within the palace grounds.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 7 AM – 10 PM</span>
                <span className="flex items-center gap-1.5"><Waves className="w-4 h-4 text-gold-400" /> 25m Infinity Pool</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.9 Rating</span>
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-gold-400" /> Lifeguard On Duty</span>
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
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Pool Complex</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Liquid Luxury</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                Amrit Kund — &quot;Pool of Nectar&quot; — draws its name from the mythological elixir of immortality. Our pool complex
                is designed to be equally life-giving, offering a serene escape surrounded by manicured palace gardens,
                fragrant jasmine hedges, and the gentle sound of flowing water.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                The centrepiece is our 25-metre heated infinity pool with a vanishing edge that seems to merge with the horizon.
                Surrounding it are luxury cabanas, a vitality jacuzzi, a children&apos;s splash zone, and a full-service poolside
                bar and grill.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "4", label: "Pool Zones" }, { num: "12", label: "Private Cabanas" }, { num: "28°C", label: "Year Round" }].map((s) => (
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
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Amenities</p>
            <h2 className="font-display text-4xl text-midnight-950">Poolside Luxury</h2>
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

      {/* Pool Zones */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Four Zones ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Pool Complex Map</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POOL_ZONES.map((zone, i) => (
              <FadeIn key={zone.name} delay={i * 80} className="flex">
                <div className="flex-1 bg-midnight-900/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 transition-all flex flex-col">
                  <h3 className="font-heading font-semibold text-marble-50 text-lg mb-2">{zone.name}</h3>
                  <p className="text-marble-400 font-body text-sm leading-relaxed mb-3 flex-1">{zone.desc}</p>
                  <div className="flex gap-4 text-xs font-heading text-gold-400">
                    <span>Size: {zone.size}</span>
                    <span>Temp: {zone.temp}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Info */}
      <section className="py-20 bg-white">
        <div className="royal-container max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Plan Your Visit</p>
            <h2 className="font-display text-4xl text-midnight-950">Pool Information</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {[
                { label: "Morning Swim", time: "7:00 AM – 10:00 AM", note: "Lap swim & sunrise sessions" },
                { label: "Daytime", time: "10:00 AM – 6:00 PM", note: "Full facilities & dining" },
                { label: "Evening", time: "6:00 PM – 10:00 PM", note: "Moonlit swims & cocktails" },
              ].map((slot) => (
                <div key={slot.label} className="bg-marble-50 rounded-2xl p-6 text-center border border-marble-200">
                  <p className="font-heading font-semibold text-crimson-700 text-lg mb-1">{slot.label}</p>
                  <p className="text-midnight-800 font-body font-medium">{slot.time}</p>
                  <p className="text-midnight-400 font-body text-sm mt-1">{slot.note}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="bg-crimson-50 border border-crimson-200 rounded-2xl p-6 text-center">
              <p className="text-crimson-700 font-heading font-semibold mb-2">Pool Towels & Sunscreen Provided</p>
              <p className="text-midnight-600 font-body text-sm">Shower required before swimming. Swimming attire only — no street clothing in pool area.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Dive Into Luxury</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              Pool access is complimentary for all hotel guests. Private cabanas can be reserved in advance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking"><Button variant="default" size="lg">Book Your Stay <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              <Link href="/contact"><Button variant="outline" size="lg">Reserve a Cabana</Button></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
