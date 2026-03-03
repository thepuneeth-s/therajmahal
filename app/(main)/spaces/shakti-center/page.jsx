"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Dumbbell, Clock, Star, Heart, ArrowRight,
  Zap, Target, Trophy, Users, Flame, Apple, PersonStanding,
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

const PROGRAMS = [
  { name: "Royal Morning Yoga", duration: "60 min", price: "Complimentary", desc: "Traditional Hatha yoga in our palace courtyard at dawn — guided by a certified yogi.", tag: "Daily" },
  { name: "Personal Training", duration: "60 min", price: "₹3,500", desc: "One-on-one sessions with certified fitness coaches — customised plans for your goals.", tag: "Premium" },
  { name: "Warrior Bootcamp", duration: "45 min", price: "₹1,200", desc: "High-intensity group circuit inspired by Rajput warrior training — burn, build, conquer.", tag: "Group" },
  { name: "Pilates & Core", duration: "50 min", price: "₹1,500", desc: "Reformer Pilates with certified instructors — strengthen core, improve posture and flexibility.", tag: "Studio" },
  { name: "Boxing Fitness", duration: "45 min", price: "₹1,800", desc: "Cardio boxing with professional trainers — build power, agility, and endurance.", tag: "Combat" },
  { name: "Guided Meditation", duration: "30 min", price: "Complimentary", desc: "Evening mindfulness session in the palace meditation garden — calm your mind for restful sleep.", tag: "Wellness" },
];

const FEATURES = [
  { icon: Zap, title: "State-of-the-Art Equipment", desc: "Technogym cardio machines, free weights up to 50kg, cable stations, and functional training rigs." },
  { icon: Target, title: "Personal Trainers", desc: "Certified fitness professionals available for one-on-one or group sessions, tailored to your goals." },
  { icon: PersonStanding, title: "Yoga & Pilates Studio", desc: "Dedicated studio with mirror walls, wooden flooring, and reformer machines." },
  { icon: Flame, title: "Combat Zone", desc: "Boxing bags, speed balls, and MMA mats — release energy with our martial arts trainers." },
  { icon: Apple, title: "Nutrition Bar", desc: "Fresh smoothies, protein shakes, cold-pressed juices, and healthy snacks post-workout." },
  { icon: Trophy, title: "Fitness Assessments", desc: "Complimentary body composition analysis and personalised workout plans for hotel guests." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", alt: "Modern gym equipment" },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80", alt: "Yoga session" },
  { src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80", alt: "Boxing training" },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80", alt: "Group fitness class" },
];

export default function ShaktiCenterPage() {
  return (
    <div className="min-h-screen bg-marble-50">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-midnight-950/30" />
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="royal-container">
            <FadeIn>
              <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Power & Strength ✦</p>
              <h1 className="font-display text-5xl md:text-7xl text-marble-50 mb-4">Shakti Center</h1>
              <p className="text-marble-300 font-body text-lg max-w-2xl mb-6">
                Unleash your inner warrior. Our luxury fitness centre combines world-class equipment with personal training,
                yoga, and martial arts — all within the palace walls.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-body text-marble-300">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> 5 AM – 10 PM</span>
                <span className="flex items-center gap-1.5"><Dumbbell className="w-4 h-4 text-gold-400" /> 3,000 sq ft</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold-400" /> 4.8 Rating</span>
                <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-gold-400" /> Complimentary for Guests</span>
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
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Facility</p>
              <h2 className="font-display text-4xl text-crimson-700 mb-6">Train Like Royalty</h2>
              <p className="text-midnight-600 font-body leading-relaxed mb-4">
                Shakti — meaning &quot;Power&quot; — is our 3,000 sq ft fitness centre designed to inspire strength of body and mind.
                Equipped with the latest Technogym machines, free weights, a dedicated yoga studio, and a combat zone,
                it rivals the best gyms anywhere in the world.
              </p>
              <p className="text-midnight-600 font-body leading-relaxed mb-6">
                What sets Shakti Center apart is the fusion of ancient Indian wellness traditions with modern fitness science.
                Begin your day with sunrise yoga in the palace courtyard, push your limits with a personal trainer, and recover
                with an Ayurvedic massage at Sukoon Mahal.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ num: "3K", label: "Square Feet" }, { num: "8", label: "Certified Trainers" }, { num: "24/7", label: "For Guests" }].map((s) => (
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
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.3em] mb-3">Facilities</p>
            <h2 className="font-display text-4xl text-midnight-950">The Shakti Arsenal</h2>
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

      {/* Programs */}
      <section className="py-20 bg-midnight-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 30% 40%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="royal-container relative z-10">
          <FadeIn className="text-center mb-14">
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">✦ Fitness Programs ✦</p>
            <h2 className="font-display text-4xl text-marble-50">Classes & Training</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMS.map((item, i) => (
              <FadeIn key={item.name} delay={i * 80}>
                <div className="bg-midnight-900/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-[10px] bg-gold-400/20 text-gold-400 px-2 py-0.5 rounded-full font-heading uppercase tracking-wider">{item.tag}</span>
                      <h3 className="font-heading font-semibold text-marble-50 text-lg mt-2">{item.name}</h3>
                    </div>
                    <span className="font-display text-gold-400 text-lg">{item.price}</span>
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
            <h2 className="font-display text-3xl text-midnight-950 mb-4">Ignite Your Strength</h2>
            <p className="text-midnight-700 font-body max-w-xl mx-auto mb-8">
              Complimentary gym access for all hotel guests. Personal training sessions available on request.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking"><Button variant="default" size="lg">Book Your Stay <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              <Link href="/contact"><Button variant="outline" size="lg">Enquire About Training</Button></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
