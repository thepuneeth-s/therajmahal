"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { FadeIn, ScaleIn } from "../ui/ScrollAnimations";

const reviews = [
  {
    id: 1,
    name: "Aditya Sharma",
    location: "Mumbai, India",
    rating: 5,
    room: "Maharaja Suite",
    text: "An absolutely breathtaking experience. From the moment we walked through those grand gates, we were treated like royalty. The Maharaja Suite was beyond anything we imagined — pure palace luxury. The staff remembered our anniversary and surprised us with rose petals and champagne!",
    date: "February 2026",
    avatar: "AS",
  },
  {
    id: 2,
    name: "Sarah Williams",
    location: "London, UK",
    rating: 5,
    room: "Royal Heritage Room",
    text: "I've stayed at luxury hotels worldwide — The Oberoi, Four Seasons, Ritz Carlton — but The Rajmahal Grand is in a league of its own. The blend of Indian heritage with modern comfort is perfection. Dining at Darbaar was the highlight of our India trip.",
    date: "January 2026",
    avatar: "SW",
  },
  {
    id: 3,
    name: "Raj Patel",
    location: "New York, USA",
    rating: 5,
    room: "Throne Terrace Suite",
    text: "The sunset from our private terrace was magical. Every detail — from the hand-carved furniture to the silk bedsheets — tells a story of Indian craftsmanship. The Sukoon Mahal spa left us feeling reborn. We're already planning our return visit!",
    date: "December 2025",
    avatar: "RP",
  },
  {
    id: 4,
    name: "Priya Menon",
    location: "Chennai, India",
    rating: 5,
    room: "Grand Deluxe Room",
    text: "Celebrated my parents' 50th anniversary here. The staff organized a private dinner at Akaash Terrace with live sitar music. My parents were in tears — it was the most beautiful evening. Thank you, Rajmahal Grand, for making our family memory eternal.",
    date: "November 2025",
    avatar: "PM",
  },
  {
    id: 5,
    name: "James Anderson",
    location: "Sydney, Australia",
    rating: 5,
    room: "Maharaja Suite",
    text: "As a travel journalist, I've reviewed hundreds of hotels. The Rajmahal Grand is genuinely the most immersive cultural luxury experience I've encountered. It doesn't just show you Indian heritage — it makes you live it. Five stars isn't enough.",
    date: "October 2025",
    avatar: "JA",
  },
];

export default function ReviewsCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % reviews.length);
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);

  const review = reviews[current];

  return (
    <section className="royal-section bg-marble-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-gold-200/30 text-9xl font-serif pointer-events-none select-none">
        &ldquo;
      </div>
      <div className="absolute bottom-10 right-10 text-gold-200/30 text-9xl font-serif pointer-events-none select-none rotate-180">
        &ldquo;
      </div>

      <div className="royal-container relative z-10">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Guest Voices ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            Royal Testimonials
          </h2>
          <div className="royal-divider" />
        </FadeIn>

        {/* Review Card */}
        <div className="max-w-4xl mx-auto">
        <ScaleIn>
          <div className="bg-white rounded-2xl shadow-xl border border-marble-200 p-8 md:p-12 relative">
            {/* Stars */}
            <div className="flex items-center gap-1 mb-6 justify-center">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-gold-400 text-gold-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-body text-lg md:text-xl text-midnight-700 text-center leading-relaxed italic mb-8">
              &ldquo;{review.text}&rdquo;
            </blockquote>

            {/* Reviewer */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-crimson-gradient flex items-center justify-center text-marble-50 font-heading text-lg font-bold mb-3">
                {review.avatar}
              </div>
              <h4 className="font-heading font-semibold text-midnight-950 text-lg">
                {review.name}
              </h4>
              <p className="text-midnight-400 text-sm font-body">{review.location}</p>
              <p className="text-gold-600 text-xs font-heading tracking-wider mt-1">
                Stayed in {review.room} • {review.date}
              </p>
            </div>
          </div>
          </ScaleIn>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-gold-400 flex items-center justify-center text-gold-600 hover:bg-gold-400 hover:text-midnight-950 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-gold-400 w-8" : "bg-marble-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-gold-400 flex items-center justify-center text-gold-600 hover:bg-gold-400 hover:text-midnight-950 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
