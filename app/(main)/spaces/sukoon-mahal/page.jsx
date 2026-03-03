"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Heart, Clock, Star, Leaf, Droplets, Flower2,
  ArrowRight, Sparkles, Hand, Sun, Moon, Shield,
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

const TREATMENTS = [
  { name: "Royal Abhyanga Massage", duration: "90 min", price: "₹6,500", desc: "Full-body warm oil massage using palace-era herbal blends. Deeply relaxing and restorative.", tag: "Signature" },
  { name: "Shirodhara Therapy", duration: "60 min", price: "₹5,000", desc: "Continuous stream of warm medicated oil on the forehead — calms the mind and balances doshas.", tag: "Ayurvedic" },
  { name: "Couple's Palace Retreat", duration: "120 min", price: "₹12,000", desc: "Side-by-side massages, rose petal bath, champagne, and chocolate truffles in a private suite.", tag: "Romance" },
  { name: "Panchakarma Detox", duration: "5 days", price: "₹45,000", desc: "Ancient five-step purification programme with personalised diet, therapy, and yoga sessions.", tag: "Wellness" },
  { name: "Haldi-Chandan Facial", duration: "60 min", price: "₹3,200", desc: "Turmeric & sandalwood royal facial using organic ingredients — glowing, youthful skin.", tag: "Beauty" },
  { name: "Hot Stone Harmony", duration: "75 min", price: "₹4,800", desc: "Heated basalt stones melt tension, combined with aromatherapy oils for deep restoration.", tag: "Popular" },
];

const FEATURES = [
  { icon: Leaf, title: "100% Ayurvedic", desc: "All treatments use authentic Ayurvedic formulations with organically sourced herbs and oils." },
  { icon: Hand, title: "Expert Therapists", desc: "Certified healing practitioners with 10+ years of traditional Ayurvedic training." },
  { icon: Droplets, title: "Hydrotherapy Suite", desc: "Vitality pools, steam rooms, experience showers, and cold plunge — a complete water journey." },
  { icon: Sun, title: "Yoga & Meditation", desc: "Dawn yoga sessions and guided meditation in our serene garden pavilion." },
  { icon: Moon, title: "Sleep Rituals", desc: "Custom sleep enhancement programmes with aromatherapy and guided relaxation." },
  { icon: Shield, title: "Holistic Wellness", desc: "Personalised wellness consultations with our resident Ayurvedic physician." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=600&q=80", alt: "Sukoon Mahal spa interior" },
  { src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80", alt: "Ayurvedic massage therapy" },
  { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80", alt: "Relaxation room" },
  { src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80", alt: "Treatment room" },
];

export default function SukoonMahalPage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Palace of Peace ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Sukoon Mahal</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                A sanctuary of serenity within the palace walls. Our world-class Ayurvedic spa blends ancient healing wisdom with modern wellness luxury.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 6 AM – 10 PM</span>
                <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-gold-400" /> 15 Treatment Rooms</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.9 Rating</span>
                <span className="flex items-center gap-1.5"><Flower2 className="w-4 h-4 text-gold-400" /> Ayurvedic Centre</span>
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
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Philosophy</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Ancient Healing, Royal Luxury</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                Sukoon Mahal — &quot;Palace of Peace&quot; — is our award-winning wellness destination where the 5,000-year-old science of
                Ayurveda meets contemporary spa luxury. Every treatment begins with a personal dosha consultation to create a bespoke healing journey.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                Set within restored palace chambers with marble fountains and fragrant gardens, the spa offers 15 treatment rooms,
                a hydrotherapy circuit, yoga pavilion, and meditation gardens — all designed to restore body, mind, and spirit.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "15", label: "Treatment Rooms" }, { num: "20+", label: "Therapies" }, { num: "5000yr", label: "Healing Tradition" }].map((s) => (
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
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Wellness Offerings</p>
            <h2 className="font-display text-4xl text-midnight-950">The Sukoon Experience</h2>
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

      {/* Treatments Menu */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Treatment Menu ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Signature Therapies</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TREATMENTS.map((item, i) => (
              <FadeIn key={item.name} delay={i * 80}>
                <div className="bg-midnight-900/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-[10px] bg-gold-400/20 text-gold-400 px-2 py-0.5 rounded-full font-heading uppercase tracking-wider">{item.tag}</span>
                      <h3 className="font-heading font-semibold text-marble-50 text-lg mt-2">{item.name}</h3>
                    </div>
                    <span className="font-display text-gold-400 text-xl">{item.price}</span>
                  </div>
                  <p className="text-marble-400 font-body text-sm leading-relaxed mb-2">{item.desc}</p>
                  <p className="text-marble-500 text-xs font-heading"><Clock className="w-3 h-3 inline mr-1" />{item.duration}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Begin Your Wellness Journey</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              Book a treatment or explore our multi-day wellness retreat packages for deep restoration.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking"><Button variant="default" size="lg">Book a Treatment <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              <Link href="/contact"><Button variant="outline" size="lg">Wellness Enquiry</Button></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
