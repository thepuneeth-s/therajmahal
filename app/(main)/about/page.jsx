"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Award, Crown, Heart, MapPin, Star, Users, History, Sparkles, ArrowRight, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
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

/* ── Cinematic Fullscreen Scroll-Triggered Video ── */
const VIDEO_STOP_TIME = 109; // 1:49 in seconds

const REVEAL_LINES = [
  { text: "A Glimpse Into Royalty", type: "subtitle" },
  { text: "Where History", type: "heading" },
  { text: "Comes Alive", type: "heading" },
  { text: "Witness the magnificence that has enchanted", type: "body" },
  { text: "guests for nearly two centuries.", type: "body" },
];

function VideoShowcase() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [phase, setPhase] = useState("text"); // "text" → "video" → "image"
  const [visibleLines, setVisibleLines] = useState(0);
  const [textDone, setTextDone] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [sectionInView, setSectionInView] = useState(false);

  // Observe when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Phase 1: Animate text lines one by one when section is in view
  useEffect(() => {
    if (!sectionInView || textDone) return;
    if (visibleLines >= REVEAL_LINES.length) {
      setTimeout(() => {
        setTextDone(true);
        setPhase("video");
      }, 2500);
      return;
    }
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 800);
    return () => clearTimeout(timer);
  }, [sectionInView, visibleLines, textDone]);

  // Phase 2: Auto-play video once text animation is done
  useEffect(() => {
    if (phase !== "video" || videoStarted) return;
    const video = videoRef.current;
    if (!video) return;
    const timer = setTimeout(() => {
      video.currentTime = 0;
      video.muted = true;
      video.play().catch(() => {});
      setVideoStarted(true);
    }, 300);
    return () => clearTimeout(timer);
  }, [phase, videoStarted]);

  // Pause video when scrolled out of view
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!sectionInView && videoStarted && !video.paused && phase === "video") {
      video.pause();
    } else if (sectionInView && videoStarted && video.paused && phase === "video" && !showImage) {
      video.play().catch(() => {});
    }
  }, [sectionInView, videoStarted, phase, showImage]);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const pct = (video.currentTime / VIDEO_STOP_TIME) * 100;
    setProgress(Math.min(pct, 100));
    if (video.currentTime >= VIDEO_STOP_TIME) {
      video.pause();
      setPhase("image");
      setTimeout(() => setShowImage(true), 500);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, []);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-midnight-950" style={{ minHeight: "100svh" }}>
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(183,135,38,0.06),transparent_70%)]" />

      {/* ── Phase 1: Animated Text Reveal ── */}
      <div
        className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-1000 ${
          phase !== "text" ? "opacity-0 pointer-events-none scale-95" : "opacity-100"
        }`}
      >
        <div className="text-center px-6 max-w-3xl">
          {REVEAL_LINES.map((line, i) => (
            <div
              key={i}
              className={`transition-all duration-1000 ease-out ${
                i < visibleLines
                  ? "opacity-100 translate-y-0 blur-0"
                  : "opacity-0 translate-y-6 blur-sm"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {line.type === "subtitle" && (
                <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-4">
                  {line.text}
                </p>
              )}
              {line.type === "heading" && (
                <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-marble-50 leading-tight">
                  {line.text}
                </h2>
              )}
              {line.type === "body" && (
                <p className="text-marble-400 font-body text-lg md:text-xl mt-1">
                  {line.text}
                </p>
              )}
            </div>
          ))}

          {/* Scroll hint */}
          <div
            className={`mt-10 transition-all duration-700 ${
              visibleLines >= REVEAL_LINES.length ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="w-6 h-10 border-2 border-gold-400/40 rounded-full mx-auto flex items-start justify-center pt-2">
              <div className="w-1 h-2.5 bg-gold-400/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Phase 2 & 3: Video + Image ── */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          phase !== "text" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 overflow-hidden lg:hidden">
          <Image
            src="/assets/the-royal-grand.avif"
            alt=""
            fill
            className="scale-110 object-cover blur-2xl opacity-50"
            sizes="100vw"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-midnight-950/40" />
        </div>

        {/* Video */}
        <video
          ref={videoRef}
          src="/assets/wshbtaj.mp4"
          width={1920}
          height={1080}
          poster="/assets/the-royal-grand.avif"
          className={`absolute left-0 top-1/2 h-auto w-full -translate-y-1/2 object-contain transition-opacity duration-1000 lg:inset-0 lg:h-full lg:w-full lg:translate-y-0 lg:object-cover ${
            showImage ? "opacity-0" : "opacity-100"
          }`}
          onTimeUpdate={handleTimeUpdate}
          playsInline
          muted
          preload="auto"
        >
          Your browser does not support the video element.
        </video>

        {/* Image Reveal */}
        <div
          className={`absolute inset-0 transition-all duration-[2500ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            showImage ? "opacity-100 scale-100" : "opacity-0 scale-[1.08]"
          }`}
        >
          {/* Cinematic letterbox bars */}
          <div className={`absolute inset-x-0 top-0 h-16 md:h-20 bg-midnight-950 z-10 transition-all duration-[2000ms] ease-out ${showImage ? "opacity-100" : "opacity-0 -translate-y-full"}`} />
          <div className={`absolute inset-x-0 bottom-0 h-16 md:h-20 bg-midnight-950 z-10 transition-all duration-[2000ms] ease-out ${showImage ? "opacity-100" : "opacity-0 translate-y-full"}`} />

          <Image
            src="/assets/the-royal-grand.avif"
            alt="The Rajmahal Grand — A Royal Heritage"
            fill
            className={`object-cover transition-all duration-[4000ms] ease-out ${showImage ? "scale-100 blur-0" : "scale-110 blur-[2px]"}`}
            sizes="100vw"
            priority={false}
          />

          {/* Ambient golden vignette */}
          <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,20,0.7)_100%)] z-10 transition-opacity duration-[3000ms] ${showImage ? "opacity-100" : "opacity-0"}`} />

          {/* Text overlay on image */}
          <div className="absolute inset-0 z-20 flex items-end justify-center pb-24 md:pb-28">
            {/* Decorative line */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-[2000ms] delay-[800ms] ease-out ${showImage ? "opacity-100 w-24 md:w-32" : "opacity-0 w-0"}`}>
              <div className="h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
            </div>

            <div className="text-center px-6">
              {/* Subtitle badge */}
              <div className={`transition-all duration-1000 delay-[1000ms] ease-out ${showImage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                <div className="inline-block border border-gold-400/30 rounded-full px-5 py-1.5 mb-4 backdrop-blur-sm bg-midnight-950/20">
                  <p className="font-heading text-gold-400 text-xs uppercase tracking-[0.3em]">
                    The Rajmahal Grand
                  </p>
                </div>
              </div>
              {/* Main heading - line 1 */}
              <div className={`transition-all duration-1000 delay-[1400ms] ease-out ${showImage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="font-display text-3xl md:text-5xl text-marble-50 leading-tight">
                  Where Every Moment
                </p>
              </div>
              {/* Main heading - line 2 */}
              <div className={`transition-all duration-1000 delay-[1800ms] ease-out ${showImage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="font-display text-3xl md:text-5xl leading-tight">
                  <span className="text-gold-400">is Majestic</span>
                </p>
              </div>
              {/* Subtle line separator */}
              <div className={`transition-all duration-[1500ms] delay-[2200ms] ease-out mx-auto ${showImage ? "opacity-100 w-20" : "opacity-0 w-0"}`}>
                <div className="h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent mt-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Top gradient */}
        {!showImage && phase === "video" && (
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-midnight-950/50 to-transparent pointer-events-none z-10" />
        )}

        {/* Bottom bar: progress + mute */}
        {!showImage && phase === "video" && (
          <div className="absolute bottom-0 inset-x-0 z-30 bg-gradient-to-t from-midnight-950/70 to-transparent pt-16 pb-5 px-6">
            <div className="max-w-5xl mx-auto flex items-center gap-4">
              {/* Mute button */}
              <button
                onClick={toggleMute}
                className="w-9 h-9 rounded-full bg-marble-50/10 backdrop-blur-sm flex items-center justify-center border border-marble-50/20 hover:bg-marble-50/20 transition-all"
              >
                {muted ? (
                  <VolumeX className="w-4 h-4 text-marble-200" />
                ) : (
                  <Volume2 className="w-4 h-4 text-marble-200" />
                )}
              </button>
              {/* Progress */}
              <div className="flex-1 h-1 bg-marble-50/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold-400 to-gold-500 rounded-full transition-all duration-300 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-marble-400 font-body text-xs tabular-nums min-w-[3.5rem] text-right">
                {formatTime((progress / 100) * VIDEO_STOP_TIME)} / {formatTime(VIDEO_STOP_TIME)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Corner accents (always visible) */}
      <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-gold-400/20 pointer-events-none z-10" />
      <div className="absolute top-4 right-4 w-10 h-10 border-t border-r border-gold-400/20 pointer-events-none z-10" />
      <div className="absolute bottom-4 left-4 w-10 h-10 border-b border-l border-gold-400/20 pointer-events-none z-10" />
      <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-gold-400/20 pointer-events-none z-10" />
    </section>
  );
}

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

      {/* Cinematic Video Showcase */}
      <VideoShowcase />

      {/* CTA */}
      <section className="bg-marble-100 py-16">
        <div className="royal-container text-center">
          <FadeIn>
            <h2 className="font-display text-3xl text-midnight-900 mb-3">Experience the Royal Legacy</h2>
            <p className="text-marble-600 font-body max-w-lg mx-auto mb-6">
              Come be a part of our story. Your royal chapter awaits.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/rooms">
                <Button variant="gold" size="lg">
                  Book Your Stay <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg">
                  Explore the Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
