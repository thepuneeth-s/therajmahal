"use client";

import { ScrollText, BookOpen, CreditCard, ShieldCheck, Ban, Scale, AlertTriangle, Handshake } from "lucide-react";

const SECTIONS = [
  {
    icon: BookOpen,
    title: "Reservations & Booking",
    items: [
      "All reservations are subject to availability and confirmation by The Rajmahal Grand Hotels.",
      "A valid credit or debit card is required at the time of booking. For certain room categories and peak dates, advance payment or a non-refundable deposit may be required.",
      "Room rates are quoted in Indian Rupees (₹) and include applicable taxes unless stated otherwise. Additional charges such as minibar, spa services, and dining are billed separately.",
      "Check-in time is 2:00 PM and check-out time is 12:00 PM. Early check-in and late check-out are subject to availability and may incur additional charges.",
      "Guests must be at least 18 years of age to check in. A valid government-issued photo ID is mandatory at check-in.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment & Pricing",
    items: [
      "We accept all major credit cards (Visa, Mastercard, American Express, Diners Club), debit cards, UPI, net banking, and bank transfers.",
      "A pre-authorisation hold may be placed on your card at check-in to cover incidental charges. The hold will be released within 7–10 business days after check-out.",
      "All prices displayed on our website are the best available rates at the time of viewing and may change without prior notice.",
      "Promotional rates, packages, and offers are subject to specific terms and blackout dates. These cannot be combined with other discounts unless explicitly stated.",
      "GST and applicable service charges are included in the displayed rate unless otherwise noted.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Guest Conduct & Responsibilities",
    items: [
      "Guests are expected to conduct themselves with decorum befitting the royal heritage of our property. Any behaviour that disturbs other guests or damages hotel property may result in immediate eviction without refund.",
      "The hotel is not liable for loss or damage to personal belongings, valuables, or vehicles. Safe deposit boxes are available at the front desk for securing valuables.",
      "Smoking is strictly prohibited in all indoor areas. Designated smoking zones are available in outdoor spaces. Violation may result in a deep-cleaning surcharge of ₹10,000.",
      "Pets are not permitted on the property, with the exception of certified service animals upon prior arrangement.",
      "The maximum occupancy per room must be adhered to as per fire safety regulations. Additional guests beyond the stated capacity will require an additional room booking.",
    ],
  },
  {
    icon: Ban,
    title: "Prohibited Activities",
    items: [
      "Illegal activities of any nature are strictly prohibited on hotel premises.",
      "Unauthorised commercial photography, filming, or drone operations require prior written consent from hotel management.",
      "Outside food and beverages are not permitted in public areas, restaurants, or the pool deck.",
      "Guests may not host events, parties, or gatherings in guest rooms without prior approval and applicable event fees.",
      "Subletting or transferring reservations to third parties is not permitted.",
    ],
  },
  {
    icon: Scale,
    title: "Liability & Indemnification",
    items: [
      "The Rajmahal Grand Hotels shall not be held liable for any indirect, incidental, or consequential damages arising from your stay or use of our services.",
      "We are not responsible for disruptions caused by force majeure events including but not limited to natural disasters, pandemics, strikes, government actions, or infrastructure failures.",
      "The hotel reserves the right to change, modify, or discontinue any service, facility, or amenity without prior notice.",
      "Guests agree to indemnify and hold The Rajmahal Grand Hotels harmless from any claims arising from their actions or conduct during their stay.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Intellectual Property",
    items: [
      "All content on this website — including text, images, logos, design elements, and multimedia — is the property of The Rajmahal Grand Hotels and is protected by Indian and international copyright laws.",
      "You may not reproduce, distribute, modify, or commercially use any content from our website without prior written consent.",
      "The Rajmahal Grand Hotels name, logo, and tagline \"Where Every Guest Is Maharaja\" are registered trademarks.",
    ],
  },
  {
    icon: Handshake,
    title: "Governing Law & Disputes",
    items: [
      "These Terms of Service are governed by and construed in accordance with the laws of India.",
      "Any disputes arising from or related to these terms or your stay shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan, India.",
      "We encourage guests to first contact our Guest Relations team to resolve any concerns amicably before pursuing formal legal channels.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            Royal Standards
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Terms of Service
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            Please review the following terms that govern your use of our website and services at
            The Rajmahal Grand Hotels.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/20 rounded-full px-5 py-2">
            <ScrollText className="w-4 h-4 text-gold-400" />
            <span className="text-gold-300 text-sm font-body">Last Updated: 1 January 2026</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container max-w-4xl">
          {/* Introduction */}
          <div className="bg-white border border-gold-200/50 rounded-xl p-6 md:p-8 mb-10 shadow-sm">
            <p className="font-body text-midnight-600 leading-relaxed">
              By accessing our website, making a reservation, or staying at The Rajmahal Grand Hotels,
              you agree to be bound by these Terms of Service. If you do not agree with any part of
              these terms, please refrain from using our services. These terms apply to all guests,
              visitors, and users of our digital platforms.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {SECTIONS.map((section, idx) => {
              const Icon = section.icon;
              return (
                <div key={idx} className="bg-white border border-gold-200/50 rounded-xl p-6 md:p-8 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-crimson-50 rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-crimson-700" />
                    </div>
                    <h2 className="font-heading text-xl text-midnight-800 tracking-wide">
                      {section.title}
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-gold-500 mt-1.5 text-xs">◆</span>
                        <p className="font-body text-midnight-500 text-sm leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Acceptance */}
          <div className="mt-10 bg-gradient-to-r from-midnight-900 to-crimson-900 rounded-xl p-6 md:p-8 text-center">
            <ScrollText className="w-8 h-8 text-gold-400 mx-auto mb-3" />
            <h3 className="font-heading text-lg text-marble-50 tracking-wide mb-2">
              Acceptance of Terms
            </h3>
            <p className="font-body text-marble-300 text-sm max-w-xl mx-auto">
              By proceeding with your booking or continuing to use our website, you acknowledge that
              you have read, understood, and agree to be bound by these Terms of Service and our
              Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
