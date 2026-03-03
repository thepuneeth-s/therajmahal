"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Crown, Heart, MapPin, Star, Users, History, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

/* ── Intersection Observer Hook ──────────────── */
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

/* ── Animated wrapper ────────────────────────── */
function FadeIn({ children, className = "", delay = 0, direction = "up" }) {
  const [ref, inView] = useInView();
  const dirs = {
    up: "translate-y-8",
    down: "-translate-y-8",
    left: "translate-x-8",
    right: "-translate-x-8",
    none: "translate-y-0",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${dirs[direction]}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const MILESTONES = [
  { year: "1835", title: "The Foundation", desc: "Built as a royal residence for the Maharaja of Jaipur, designed by master artisans." },
  { year: "1870", title: "The Golden Expansion", desc: "New wings added — the Sheesh Mahal, royal gardens, and grand Durbar Hall completed." },
  { year: "1920", title: "Host to Royalty", desc: "Served as a guest palace for visiting dignitaries, viceroys, and heads of state." },
  { year: "1947", title: "A New Dawn", desc: "India's independence marks a new chapter — the palace becomes a symbol of cultural pride." },
  { year: "1972", title: "Heritage Restoration", desc: "Meticulously restored preserving Mughal and Rajput architectural details." },
  { year: "2005", title: "Grand Opening", desc: "Transformed into a luxury heritage hotel, open to discerning travelers worldwide." },
  { year: "2012", title: "Sukoon Mahal Spa", desc: "Launched world-class Ayurvedic wellness centre, blending ancient healing with modern therapies." },
  { year: "2018", title: "Award-Winning", desc: "Named 'India's Leading Heritage Hotel' by World Travel Awards for the first time." },
  { year: "2022", title: "Sustainable Luxury", desc: "Achieved Green Globe certification — solar-powered wings, zero-waste kitchens, and heritage gardens." },
  { year: "2024", title: "The Digital Era", desc: "Launched AI-powered digital concierge and smart room technology across all suites." },
  { year: "2026", title: "A New Legacy", desc: "Celebrating 191 years — new royal experiences, curated packages, and the vision for the next century." },
];

const VALUES = [
  { icon: Crown, title: "Royal Heritage", desc: "We honor centuries of Indian royal tradition in every guest experience." },
  { icon: Heart, title: "Heartfelt Hospitality", desc: "Atithi Devo Bhava — The guest is God. This is our guiding principle." },
  { icon: Sparkles, title: "Timeless Luxury", desc: "Where ancient elegance meets contemporary comforts seamlessly." },
  { icon: Award, title: "Excellence Always", desc: "A relentless pursuit of perfection in every detail, every day." },
];

const TEAM = [
  { name: "Vikram Singh Rathore", role: "General Manager", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { name: "Anika Sharma", role: "Head of Guest Relations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
  { name: "Chef Rajendra Prasad", role: "Executive Chef", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
  { name: "Dr. Meera Kapoor", role: "Spa & Wellness Director", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <FadeIn>
            <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">Our Story</p>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">About The Rajmahal Grand</h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-marble-400 font-body max-w-2xl mx-auto">
              A living testament to India&apos;s royal legacy, where centuries of grandeur meet the art of modern luxury hospitality.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story Section */}
      <section className="royal-container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <div>
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.2em] mb-2">The Legacy</p>
              <h2 className="font-display text-3xl text-midnight-900 mb-6">Nearly Two Centuries of Grandeur</h2>
              <div className="space-y-4 font-body text-marble-600 leading-relaxed">
                <p>
                  The Rajmahal Grand Hotels began as a dream of Maharaja Sawai Jai Singh III in 1835 — a palace that would
                  embody the finest traditions of Rajputana hospitality. Nestled in the heart of Jaipur&apos;s royal quarter,
                  the palace was designed by master artisans who wove together Mughal precision and Rajput grandeur.
                </p>
                <p>
                  For over a century, these halls hosted maharajas, viceroys, and world leaders. Every corridor whispers
                  stories of grand durbars, royal celebrations, and diplomatic exchanges that shaped the course of history.
                </p>
                <p>
                  In 2005, the palace was lovingly transformed into a heritage hotel, preserving every carved jharokha,
                  painted fresco, and marble inlay while introducing world-class amenities. Today, The Rajmahal Grand
                  stands as one of India&apos;s most celebrated luxury heritage hotels.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={200}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600" alt="Palace exterior" className="rounded-xl h-56 w-full object-cover" />
                <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600" alt="Heritage corridor" className="rounded-xl h-40 w-full object-cover" />
              </div>
              <div className="space-y-4 mt-8">
                <img src="https://images.unsplash.com/photo-1548013146-72479768bada?w=600" alt="Indian architecture" className="rounded-xl h-40 w-full object-cover" />
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600" alt="Royal suite" className="rounded-xl h-56 w-full object-cover" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-marble-100 py-16 overflow-hidden">
        <div className="royal-container">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.2em] mb-2">Our Journey</p>
              <h2 className="font-display text-3xl text-midnight-900">Through the Ages</h2>
            </div>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gold-300 hidden md:block" />
            <div className="space-y-8">
              {MILESTONES.map((milestone, idx) => (
                <FadeIn
                  key={milestone.year}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 80}
                >
                  <div className={`flex flex-col md:flex-row items-center gap-6 ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                    <div className={`md:w-5/12 ${idx % 2 === 1 ? "md:text-left" : "md:text-right"}`}>
                      <span className="font-display text-2xl text-gold-600">{milestone.year}</span>
                      <h3 className="font-heading text-lg text-midnight-900 mt-1">{milestone.title}</h3>
                      <p className="font-body text-marble-600 text-sm mt-1">{milestone.desc}</p>
                    </div>
                    <div className="w-5 h-5 bg-gold-400 rounded-full border-4 border-marble-100 flex-shrink-0 z-10 hidden md:block shadow-md shadow-gold-400/30" />
                    <div className="md:w-5/12" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="royal-container py-16">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.2em] mb-2">What We Stand For</p>
            <h2 className="font-display text-3xl text-midnight-900">Our Values</h2>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }, idx) => (
            <FadeIn key={title} delay={idx * 120}>
              <div className="text-center p-6 bg-white border border-marble-200 rounded-xl hover:shadow-lg hover:border-gold-300 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-crimson-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-crimson-700" />
                </div>
                <h3 className="font-heading text-midnight-900 mb-2">{title}</h3>
                <p className="font-body text-marble-600 text-sm">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-midnight-900 to-crimson-900 py-16 overflow-hidden">
        <div className="royal-container grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-marble-50">
          {[
            { value: "191", label: "Years of Heritage" },
            { value: "97", label: "Luxurious Rooms" },
            { value: "50K+", label: "Happy Guests" },
            { value: "4.9", label: "Guest Rating" },
          ].map((stat, idx) => (
            <FadeIn key={stat.label} delay={idx * 150}>
              <div>
                <p className="font-display text-4xl md:text-5xl text-gold-400">{stat.value}</p>
                <p className="font-body text-marble-300 text-sm mt-1">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="royal-container py-16">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-gold-600 font-heading text-sm uppercase tracking-[0.2em] mb-2">The People</p>
            <h2 className="font-display text-3xl text-midnight-900">Our Leadership</h2>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, idx) => (
            <FadeIn key={member.name} delay={idx * 120}>
              <div className="text-center group">
                <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gold-200 group-hover:border-gold-400 group-hover:scale-105 transition-all duration-300">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-heading text-midnight-900">{member.name}</h3>
                <p className="font-body text-marble-500 text-sm">{member.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-marble-100 py-16">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-900 mb-3">Experience the Royal Legacy</h2>
            <p className="text-marble-600 font-body max-w-lg mx-auto mb-6">
              Come be a part of our story. Your royal chapter awaits.
            </p>
            <Link href="/rooms">
              <Button variant="gold" size="lg">
                Book Your Stay <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
