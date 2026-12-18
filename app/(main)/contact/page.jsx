"use client";

import { useEffect, useState } from "react";
import { OFFERS } from "@/lib/offers";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Globe,
  Navigation,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["The Rajmahal Grand Hotels", "Civil Lines, Jaipur", "Rajasthan 302006, India"],
    color: "bg-crimson-50 text-crimson-700",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 141 234 5678", "+91 141 234 5679 (Reservations)", "+91 98765 43210 (WhatsApp)"],
    color: "bg-gold-50 text-gold-700",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@therajmahalgrand.com", "reservations@therajmahalgrand.com", "events@therajmahalgrand.com"],
    color: "bg-peacock-50 text-peacock-700",
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Reception: 24/7", "Reservations: 8 AM – 10 PM", "Dining: 7 AM – 11 PM"],
    color: "bg-midnight-50 text-midnight-700",
  },
];

const INQUIRY_TYPES = [
  "General Inquiry",
  "Package & Offer Inquiry",
  "Room Reservations",
  "Events & Weddings",
  "Corporate Bookings",
  "Spa & Wellness",
  "Feedback",
  "Careers",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const packageId = new URLSearchParams(window.location.search).get("package");
    const offer = OFFERS.find((item) => item.id === packageId);
    if (!offer) return;

    setForm((current) => ({
      ...current,
      type: "Package & Offer Inquiry",
      message: `I'm interested in the ${offer.title} package. Please share availability and booking details.`,
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message");
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">Get in Touch</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Contact Us</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            We&apos;re here to assist you with reservations, inquiries, and anything you need for your royal experience.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="royal-container -mt-12 relative z-20 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACT_INFO.map(({ icon: Icon, title, lines, color }) => (
            <Card key={title} className="border-gold-200/50 hover:shadow-lg transition-shadow">
              <CardContent className="p-5">
                <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-midnight-900 mb-2">{title}</h3>
                {lines.map((line) => (
                  <p key={line} className="text-sm text-marble-600 font-body">{line}</p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="royal-container pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-gold-600" />
                Send Us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-display text-xl text-midnight-900 mb-2">Message Sent!</h3>
                  <p className="text-marble-500 font-body text-sm mb-4">
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Send Another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Full Name *</label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Email *</label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Phone</label>
                      <Input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Inquiry Type *</label>
                      <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        required
                        className="w-full bg-white border border-marble-300 rounded-lg px-4 py-3 text-midnight-900 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
                      >
                        <option value="">Select type</option>
                        {INQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      rows={5}
                      required
                      className="w-full bg-white border border-marble-300 rounded-lg px-4 py-3 text-midnight-900 font-body placeholder:text-marble-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all resize-none"
                    />
                  </div>
                  {submitError && (
                    <p className="text-sm text-red-700" role="alert">{submitError}</p>
                  )}
                  <Button variant="gold" size="lg" className="w-full" type="submit">
                    <Send className="w-4 h-4 mr-2" /> {submitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Map */}
          <div className="space-y-6">
            <Card className="border-gold-200/50 overflow-hidden">
              <div className="h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.2594!2d75.8042!3d26.9196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db40000000001%3A0x1!2sRambagh%20Palace%2C%20Jaipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </Card>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://www.google.com/maps/dir//Rambagh+Palace,+Bhawani+Singh+Rd,+Rambagh,+Jaipur,+Rajasthan+302005,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="border-gold-200/50 bg-gradient-to-br from-crimson-50 to-marble-50 hover:shadow-lg hover:border-crimson-300 transition-all cursor-pointer">
                  <CardContent className="p-5 text-center">
                    <Navigation className="w-8 h-8 text-crimson-700 mx-auto mb-2" />
                    <h3 className="font-heading text-midnight-900 text-sm mb-1">Getting Here</h3>
                    <p className="text-xs text-marble-600 font-body">
                      12 km from Jaipur International Airport. 3 km from Jaipur Junction Railway Station.
                    </p>
                    <p className="text-xs text-crimson-700 font-heading mt-2 tracking-wider uppercase">Open in Google Maps &rarr;</p>
                  </CardContent>
                </Card>
              </a>
              <Card className="border-gold-200/50 bg-gradient-to-br from-gold-50 to-marble-50">
                <CardContent className="p-5 text-center">
                  <Globe className="w-8 h-8 text-gold-700 mx-auto mb-2" />
                  <h3 className="font-heading text-midnight-900 text-sm mb-1">Follow Us</h3>
                  <div className="flex justify-center gap-3 mt-3">
                    <a href="#" className="w-9 h-9 rounded-full bg-white border border-marble-200 flex items-center justify-center text-marble-600 hover:bg-crimson-700 hover:text-white hover:border-crimson-700 transition-all">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white border border-marble-200 flex items-center justify-center text-marble-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white border border-marble-200 flex items-center justify-center text-marble-600 hover:bg-midnight-900 hover:text-white hover:border-midnight-900 transition-all">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white border border-marble-200 flex items-center justify-center text-marble-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all">
                      <Youtube className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white border border-marble-200 flex items-center justify-center text-marble-600 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
