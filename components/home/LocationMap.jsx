"use client";

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { FadeIn, ScaleIn } from "../ui/ScrollAnimations";
import { HOTEL_ADDRESS, HOTEL_PHONE } from "../../lib/constants";

export default function LocationMap() {
  return (
    <section className="royal-section bg-marble-50">
      <div className="royal-container">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Find Us ✦
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-crimson-700 mt-3 mb-4">
            The Royal Location
          </h2>
          <div className="royal-divider mb-6" />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Map */}
          <FadeIn direction="left" className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg border border-marble-200 min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.1234567890!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJaipur%2C+Rajasthan!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Location"
            />
          </FadeIn>

          {/* Info Cards */}
          <FadeIn direction="right" delay={200} className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-md border border-marble-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-crimson-700/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-crimson-700" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-midnight-950 mb-1">Address</h3>
                  <p className="text-midnight-500 font-body text-sm">{HOTEL_ADDRESS}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-marble-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-midnight-950 mb-1">Reservations</h3>
                  <p className="text-midnight-500 font-body text-sm">{HOTEL_PHONE}</p>
                  <p className="text-midnight-400 font-body text-xs mt-1">Available 24/7</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-marble-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-peacock-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-peacock-500" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-midnight-950 mb-1">Check-in / Check-out</h3>
                  <p className="text-midnight-500 font-body text-sm">Check-in: 2:00 PM</p>
                  <p className="text-midnight-500 font-body text-sm">Check-out: 11:00 AM</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-marble-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-saffron-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Navigation className="w-6 h-6 text-saffron-500" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-midnight-950 mb-1">Nearby</h3>
                  <p className="text-midnight-500 font-body text-sm">Jaipur Airport — 20 min</p>
                  <p className="text-midnight-500 font-body text-sm">Hawa Mahal — 10 min</p>
                  <p className="text-midnight-500 font-body text-sm">Amber Fort — 25 min</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
