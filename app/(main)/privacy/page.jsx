"use client";

import { Shield, Eye, Database, Lock, UserCheck, Globe, Mail, AlertCircle } from "lucide-react";

const SECTIONS = [
  {
    icon: Eye,
    title: "Information We Collect",
    content: [
      {
        subtitle: "Personal Information",
        text: "When you make a reservation, create an account, or contact us, we may collect: full name, email address, phone number, postal address, date of birth, nationality, government-issued ID (for check-in verification), and payment details.",
      },
      {
        subtitle: "Stay & Preference Data",
        text: "To enhance your royal experience, we record room preferences, dietary requirements, special occasion details, spa and dining bookings, and any specific requests you share with our concierge and staff.",
      },
      {
        subtitle: "Automatic Data",
        text: "When you visit our website, we automatically collect device information, browser type, IP address, pages viewed, time spent, and referral sources through cookies and similar technologies.",
      },
    ],
  },
  {
    icon: Database,
    title: "How We Use Your Information",
    content: [
      {
        subtitle: "Reservation & Service Delivery",
        text: "We use your personal data to process bookings, confirm reservations, arrange airport transfers, fulfil special requests, and provide personalised in-stay services including butler, spa, and dining arrangements.",
      },
      {
        subtitle: "Communication",
        text: "We may contact you regarding booking confirmations, pre-arrival details, post-stay feedback, loyalty programme updates, and exclusive offers from The Rajmahal Grand Hotels. You can opt out of promotional communications at any time.",
      },
      {
        subtitle: "Improvement & Analytics",
        text: "Aggregated and anonymised data helps us improve our website, services, room offerings, and overall guest experience. We continuously strive to elevate the standard of royal hospitality.",
      },
    ],
  },
  {
    icon: Lock,
    title: "Data Protection & Security",
    content: [
      {
        subtitle: "Encryption & Safeguards",
        text: "All payment transactions are processed through PCI-DSS compliant gateways with 256-bit SSL encryption. Personal data is stored on secure servers with restricted access, firewalls, and regular security audits.",
      },
      {
        subtitle: "Staff Access Controls",
        text: "Only authorised hotel personnel with legitimate business needs can access guest data. All staff undergo privacy training and are bound by strict confidentiality agreements.",
      },
      {
        subtitle: "Third-Party Partners",
        text: "We share data only with trusted partners essential to your stay — such as payment processors, airport transfer services, and travel agencies — under strict data protection agreements. We never sell your data to third parties.",
      },
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights & Choices",
    content: [
      {
        subtitle: "Access & Correction",
        text: "You have the right to access, update, or correct your personal information at any time through your guest dashboard or by contacting our data protection team.",
      },
      {
        subtitle: "Deletion & Portability",
        text: "You may request the deletion of your personal data, subject to applicable legal retention requirements. You may also request a portable copy of your data in a standard format.",
      },
      {
        subtitle: "Cookie Preferences",
        text: "You can manage cookie settings through your browser preferences. Disabling certain cookies may affect website functionality but will not impact your ability to make reservations via phone or email.",
      },
    ],
  },
  {
    icon: Globe,
    title: "International Guests",
    content: [
      {
        subtitle: "Cross-Border Data Transfers",
        text: "For international guests, personal data may be transferred and processed in India in accordance with India's Information Technology Act, 2000 and applicable data protection regulations. We ensure appropriate safeguards are in place for all cross-border transfers.",
      },
      {
        subtitle: "GDPR Compliance",
        text: "For guests from the European Economic Area, we comply with GDPR requirements including lawful basis for processing, data minimisation, and your right to lodge a complaint with a supervisory authority.",
      },
    ],
  },
  {
    icon: AlertCircle,
    title: "Policy Updates",
    content: [
      {
        subtitle: "Changes to This Policy",
        text: "We may update this Privacy Policy periodically to reflect changes in our practices, technology, or legal requirements. The updated policy will be posted on this page with a revised effective date. We encourage you to review this policy regularly.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">
            Your Trust Matters
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">
            Privacy Policy
          </h1>
          <p className="text-marble-400 font-body max-w-3xl mx-auto">
            At The Rajmahal Grand Hotels, safeguarding your personal information is as important to us
            as ensuring your comfort during your royal stay.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/20 rounded-full px-5 py-2">
            <Shield className="w-4 h-4 text-gold-400" />
            <span className="text-gold-300 text-sm font-body">Effective: 1 January 2026</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-marble-50 py-16">
        <div className="royal-container max-w-4xl">
          {/* Introduction */}
          <div className="bg-white border border-gold-200/50 rounded-xl p-6 md:p-8 mb-10 shadow-sm">
            <p className="font-body text-midnight-600 leading-relaxed">
              This Privacy Policy describes how The Rajmahal Grand Hotels (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              collects, uses, protects, and shares your personal information when you use our website,
              make reservations, stay at our properties, or interact with our services. By using our
              services, you agree to the practices described in this policy.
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
                  <div className="space-y-5">
                    {section.content.map((item, i) => (
                      <div key={i}>
                        <h3 className="font-heading text-sm text-gold-700 tracking-wide uppercase mb-1.5">
                          {item.subtitle}
                        </h3>
                        <p className="font-body text-midnight-500 text-sm leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact */}
          <div className="mt-10 bg-gradient-to-r from-midnight-900 to-crimson-900 rounded-xl p-6 md:p-8 text-center">
            <Mail className="w-8 h-8 text-gold-400 mx-auto mb-3" />
            <h3 className="font-heading text-lg text-marble-50 tracking-wide mb-2">
              Questions About Your Privacy?
            </h3>
            <p className="font-body text-marble-300 text-sm mb-4 max-w-xl mx-auto">
              Our Data Protection Officer is available to address any concerns or requests regarding your personal information.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center text-sm font-body">
              <span className="text-gold-300">✉ privacy@rajmahalgrand.com</span>
              <span className="hidden sm:inline text-marble-500">|</span>
              <span className="text-gold-300">☎ +91 98765 43210</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
