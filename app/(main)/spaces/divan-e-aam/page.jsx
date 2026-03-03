"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Coffee, Clock, Star, BookOpen, ArrowRight,
  Newspaper, Wifi, Armchair, Music, Gem, Users, Lamp,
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

const OFFERINGS = [
  { name: "Royal Afternoon Tea", desc: "Fine bone china, three-tiered stands of finger sandwiches, scones with clotted cream, and Indian mithai — accompanied by a curated tea selection.", price: "₹2,400", tag: "Signature" },
  { name: "Maharaja Coffee Service", desc: "Single-origin pour-over, French press, or espresso — served with complimentary biscotti and chocolates.", price: "₹600", tag: "Daily" },
  { name: "Champagne & Canapés", desc: "Moët or Veuve Clicquot by the glass, paired with seasonal canapés prepared by our executive chef.", price: "₹3,200", tag: "Premium" },
  { name: "Light Lunch Menu", desc: "Elegant salads, open sandwiches, quiche, and soup — refined yet nourishing midday options.", price: "₹1,600", tag: "Lunch" },
  { name: "Evening Cocktails", desc: "Craft cocktails and classic spirits with an Indian twist — chilli martinis, saffron sours, spiced negroni.", price: "₹1,100", tag: "Evenings" },
  { name: "Dessert Tasting", desc: "Five-course dessert journey featuring traditional palace sweets alongside modern patisserie creations.", price: "₹1,800", tag: "Indulgence" },
];

const FEATURES = [
  { icon: Armchair, title: "Plush Seating", desc: "Velvet armchairs, deep sofas, and intimate conversation nooks — designed for hours of comfort." },
  { icon: BookOpen, title: "Heritage Library", desc: "Curated collection of 500+ books on Indian history, architecture, art, and contemporary fiction." },
  { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Complimentary premium Wi-Fi throughout — perfect for casual work or browsing." },
  { icon: Music, title: "Live Piano Music", desc: "Grand piano performances daily from 4 PM – 8 PM, creating a refined ambient soundtrack." },
  { icon: Lamp, title: "Regal Interiors", desc: "Original palace architecture with marble floors, crystal chandeliers, and hand-painted frescoes." },
  { icon: Users, title: "Concierge Desk", desc: "Full-service guest relations desk — book tours, restaurants, transport, and experiences." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80", alt: "Grand lobby lounge" },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80", alt: "Elegant seating area" },
  { src: "https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=600&q=80", alt: "Heritage library corner" },
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", alt: "Coffee and pastries" },
];

export default function DivanEAamPage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Hall of the People ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Divan-e-Aam</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                The social heart of the palace. Our grand lobby lounge is where guests gather to connect, relax, savour afternoon tea,
                and soak in the timeless atmosphere of royal Indian hospitality.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 24 Hours</span>
                <span className="flex items-center gap-1.5"><Coffee className="w-4 h-4 text-gold-400" /> Tea & Coffee Lounge</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.9 Rating</span>
                <span className="flex items-center gap-1.5"><Gem className="w-4 h-4 text-gold-400" /> Heritage Space</span>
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
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Heart of the Palace</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Where All Are Welcome</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                In the great Mughal palaces, the Divan-e-Aam — &quot;Hall of the People&quot; — was the public audience hall where
                the emperor met his subjects. Our lobby lounge carries forward this spirit of gracious hospitality,
                welcoming every guest into a space of warmth and wonder.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                With its soaring arched ceilings, marble columns, crystal chandeliers, and the gentle notes of a grand piano,
                Divan-e-Aam is the ideal setting for afternoon tea, casual meetings, people-watching, or simply absorbing
                the palace&apos;s timeless beauty.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "24/7", label: "Always Open" }, { num: "500+", label: "Library Books" }, { num: "1835", label: "Heritage Year" }].map((s) => (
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
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Lounge Amenities</p>
            <h2 className="font-display text-4xl text-midnight-950">The Divan Experience</h2>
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

      {/* Menu */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Lounge Menu ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Light Bites & Beverages</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFERINGS.map((item, i) => (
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

      {/* Daily Schedule */}
      <section className="py-20 bg-white">
        <div className="royal-container max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Daily Rhythm</p>
            <h2 className="font-display text-4xl text-midnight-950">Throughout the Day</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { time: "6 AM – 11 AM", event: "Morning Coffee", desc: "Fresh pastries, newspapers, quiet ambiance" },
                { time: "11 AM – 3 PM", event: "Light Lunch", desc: "Salads, sandwiches, casual meetings" },
                { time: "3 PM – 6 PM", event: "Afternoon Tea", desc: "Royal tea service with live piano" },
                { time: "6 PM – Late", event: "Evening Cocktails", desc: "Spirits, wine, live music" },
              ].map((slot) => (
                <div key={slot.time} className="bg-marble-50 rounded-2xl p-5 border border-marble-200">
                  <p className="font-heading font-semibold text-crimson-700 mb-0.5">{slot.time}</p>
                  <p className="text-midnight-800 font-body font-medium">{slot.event}</p>
                  <p className="text-midnight-400 font-body text-sm">{slot.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="bg-crimson-50 border border-crimson-200 rounded-2xl p-6 text-center">
              <p className="text-crimson-700 font-heading font-semibold mb-2">Open to All Guests • No Reservations Needed</p>
              <p className="text-midnight-600 font-body text-sm">Complimentary for hotel guests. Walk-ins welcome. Smart casual attire appreciated.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Experience Royal Hospitality</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              The Divan-e-Aam awaits your arrival. Book your stay and make the palace lounge your living room.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking"><Button variant="default" size="lg">Book Your Stay <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              <Link href="/contact"><Button variant="outline" size="lg">Plan an Event</Button></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
