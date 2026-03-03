"use client";

import { CalendarX, Clock, AlertCircle, RefreshCw, Ban, Umbrella, PhoneCall, CreditCard } from "lucide-react";

const POLICIES = [
  {
    icon: Clock,
    title: "Standard Cancellation",
    highlight: "Free cancellation up to 72 hours before check-in",
    badge: "Most Bookings",
    badgeColor: "bg-peacock-100 text-peacock-700",
    items: [
      "Cancel 72+ hours before check-in: Full refund, no charges.",
      "Cancel 48–72 hours before check-in: 50% of the first night's rate charged.",
      "Cancel 24–48 hours before check-in: Full first night's rate charged.",
      "Cancel within 24 hours or no-show: Full stay amount charged.",
    ],
  },
  {
    icon: AlertCircle,
    title: "Peak Season & Festive Periods",
    highlight: "Stricter terms during high-demand dates",
    badge: "Oct – Mar & Festivals",
    badgeColor: "bg-saffron-100 text-saffron-700",
    items: [
      "Peak season includes October through March, Diwali, Holi, Christmas, New Year, and any dates notified at the time of booking.",
      "Cancel 7+ days before check-in: Full refund minus ₹2,000 administrative fee.",
      "Cancel 3–7 days before check-in: 50% of the total booking amount charged.",
      "Cancel within 3 days or no-show: Full booking amount charged.",
    ],
  },
  {
    icon: Ban,
    title: "Non-Refundable Rates",
    highlight: "Advance purchase & special offer bookings",
    badge: "Special Rates",
    badgeColor: "bg-crimson-100 text-crimson-700",
    items: [
      "Bookings made under non-refundable, advance purchase, or flash sale rates are fully pre-paid and non-cancellable.",
      "No refunds, credits, or date changes are permitted for non-refundable reservations.",
      "These rates are clearly marked during the booking process. Please verify before confirming.",
    ],
  },
  {
    icon: RefreshCw,
    title: "Modifications & Date Changes",
    highlight: "Flexibility for your plans",
    badge: "Flexible",
    badgeColor: "bg-gold-100 text-gold-700",
    items: [
      "Date changes are subject to availability and may result in rate adjustments based on the new travel dates.",
      "Modifications to standard rate bookings can be made free of charge up to 72 hours before check-in.",
      "Shortening of stay during your visit is treated as a partial cancellation and the applicable cancellation fees will apply to the unused nights.",
      "Room category upgrades are accommodated when available. Downgrades are subject to the prevailing rate for the requested category.",
    ],
  },
  {
    icon: Umbrella,
    title: "Force Majeure & Extraordinary Circumstances",
    highlight: "Protection during unforeseen events",
    badge: "Exceptions",
    badgeColor: "bg-midnight-100 text-midnight-700",
    items: [
      "In the event of natural disasters, government-imposed travel restrictions, pandemics, or other force majeure events, The Rajmahal Grand Hotels will offer full credit for a future stay valid for 12 months.",
      "Flight cancellations or severe weather: Provide official documentation (airline notice, weather advisory) within 48 hours for a case-by-case review.",
      "Medical emergencies: A certified medical document may qualify for a full refund or credit at management's discretion.",
    ],
  },
  {
    icon: CreditCard,
    title: "Refund Processing",
    highlight: "How and when you'll receive your refund",
    badge: "Refunds",
    badgeColor: "bg-peacock-100 text-peacock-700",
    items: [
      "Approved refunds are processed to the original payment method within 7–10 business days.",
      "Credit card refunds may take an additional 5–7 days to reflect on your statement depending on your bank.",
      "UPI and net banking refunds are typically processed within 3–5 business days.",
      "For bookings made through third-party platforms (OTAs), refund policies of the respective platform apply. Please contact them directly.",
    ],
  },
];

export default function CancellationPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            Transparent & Fair
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Cancellation Policy
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            We understand plans can change. Our cancellation terms are designed to be clear, fair,
            and respectful of your time and investment.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/20 rounded-full px-5 py-2">
            <CalendarX className="w-4 h-4 text-gold-400" />
            <span className="text-gold-300 text-sm font-body">Effective: 1 January 2026</span>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="bg-marble-50 pt-16 pb-8">
        <div className="royal-container max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-white border border-gold-200/50 rounded-xl p-5 text-center shadow-sm">
              <p className="text-3xl mb-2">✅</p>
              <p className="font-heading text-sm text-midnight-800 tracking-wide">Free Cancellation</p>
              <p className="text-xs text-midnight-500 font-body mt-1">72+ hours before check-in</p>
            </div>
            <div className="bg-white border border-gold-200/50 rounded-xl p-5 text-center shadow-sm">
              <p className="text-3xl mb-2">⚠️</p>
              <p className="font-heading text-sm text-midnight-800 tracking-wide">Partial Charge</p>
              <p className="text-xs text-midnight-500 font-body mt-1">24–72 hours before check-in</p>
            </div>
            <div className="bg-white border border-gold-200/50 rounded-xl p-5 text-center shadow-sm">
              <p className="text-3xl mb-2">❌</p>
              <p className="font-heading text-sm text-midnight-800 tracking-wide">Full Charge</p>
              <p className="text-xs text-midnight-500 font-body mt-1">Within 24 hours or no-show</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Policies */}
      <section className="bg-marble-50 pb-16">
        <div className="royal-container max-w-4xl">
          <div className="space-y-8">
            {POLICIES.map((policy, idx) => {
              const Icon = policy.icon;
              return (
                <div key={idx} className="bg-white border border-gold-200/50 rounded-xl p-6 md:p-8 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-crimson-50 rounded-full flex items-center justify-center">
                        <Icon className="w-5 h-5 text-crimson-700" />
                      </div>
                      <div>
                        <h2 className="font-heading text-lg text-midnight-800 tracking-wide">
                          {policy.title}
                        </h2>
                        <p className="text-xs text-midnight-400 font-body">{policy.highlight}</p>
                      </div>
                    </div>
                    <span className={`text-[11px] font-heading tracking-wider uppercase px-3 py-1 rounded-full ${policy.badgeColor}`}>
                      {policy.badge}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {policy.items.map((item, i) => (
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

          {/* Contact CTA */}
          <div className="mt-10 bg-gradient-to-r from-midnight-900 to-crimson-900 rounded-xl p-6 md:p-8 text-center">
            <PhoneCall className="w-8 h-8 text-gold-400 mx-auto mb-3" />
            <h3 className="font-heading text-lg text-marble-50 tracking-wide mb-2">
              Need to Cancel or Modify?
            </h3>
            <p className="font-body text-marble-300 text-sm mb-4 max-w-xl mx-auto">
              Our Guest Relations team is here to help. Contact us directly for the quickest assistance
              with any changes to your reservation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center text-sm font-body">
              <span className="text-gold-300">✉ reservations@rajmahalgrand.com</span>
              <span className="hidden sm:inline text-marble-500">|</span>
              <span className="text-gold-300">☎ +91 98765 43210</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
