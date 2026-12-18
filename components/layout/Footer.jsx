"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { LogoModal, useLogoModal } from "../ui/LogoModal";
import { HOTEL_NAME, HOTEL_PHONE, HOTEL_EMAIL, HOTEL_ADDRESS, NAV_LINKS } from "../../lib/constants";

export default function Footer() {
  const logoModal = useLogoModal();
  return (
    <footer className="bg-midnight-950 text-marble-200 border-t border-gold-400/20">
      {/* Main Footer */}
      <div className="royal-container py-12 sm:py-16">
        <div className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-x-10 md:gap-x-12 xl:grid-cols-5">
          {/* Brand */}
          <div className="min-w-0 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={logoModal.open} className="rounded-full overflow-hidden cursor-pointer hover:scale-110 transition-transform" style={{width:46,height:46}}>
                <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={46} height={46} className="w-full h-full object-cover" />
              </button>
              <div>
                <h3 className="font-display text-gold-400 text-lg tracking-wider">RAJMAHAL</h3>
                <p className="text-marble-400 text-[10px] font-heading tracking-[0.3em] uppercase">
                  Grand Hotels
                </p>
              </div>
            </div>
            <p className="text-marble-400 font-body text-sm leading-relaxed mb-6">
              Experience the grandeur of Indian royalty. Where ancient palace traditions meet modern luxury hospitality.
            </p>
            <p className="font-script text-gold-400 text-xl">
              &quot;Where Every Guest Is Maharaja&quot;
            </p>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h4 className="font-heading text-gold-400 text-lg font-semibold mb-6 tracking-wider uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="break-words text-marble-400 font-body text-sm transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bookings */}
          <div className="min-w-0">
            <h4 className="font-heading text-gold-400 text-lg font-semibold mb-6 tracking-wider uppercase">
              Royal Bookings
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/couples" className="text-marble-400 hover:text-gold-400 font-body text-sm transition-colors">
                  Couples & Love Memories
                </Link>
              </li>
              <li>
                <Link href="/family" className="text-marble-400 hover:text-gold-400 font-body text-sm transition-colors">
                  Family Holidays
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-marble-400 hover:text-gold-400 font-body text-sm transition-colors">
                  Events & Celebrations
                </Link>
              </li>
            </ul>
          </div>

          {/* Royal Spaces */}
          <div className="min-w-0">
            <h4 className="font-heading text-gold-400 text-lg font-semibold mb-6 tracking-wider uppercase">
              Royal Spaces
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Darbaar", meaning: "Royal Court Dining", slug: "darbaar" },
                { name: "Sukoon Mahal", meaning: "Palace of Peace", slug: "sukoon-mahal" },
                { name: "Akaash Terrace", meaning: "Sky Terrace", slug: "akaash-terrace" },
                { name: "Shakti Center", meaning: "Power & Strength", slug: "shakti-center" },
                { name: "Amrit Kund", meaning: "Pool of Nectar", slug: "amrit-kund" },
                { name: "Divan-e-Aam", meaning: "Hall of the People", slug: "divan-e-aam" },
              ].map((space) => (
                <li key={space.name} className="break-words text-sm">
                  <Link href={`/spaces/${space.slug}`} className="text-marble-200 font-heading hover:text-gold-400 transition-colors">
                    {space.name}
                  </Link>
                  <span className="ml-2 text-marble-500">— {space.meaning}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <h4 className="font-heading text-gold-400 text-lg font-semibold mb-6 tracking-wider uppercase">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <p className="break-words text-marble-400 text-sm font-body">{HOTEL_ADDRESS}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href={`tel:${HOTEL_PHONE.replace(/[^\d+]/g, "")}`} className="break-all text-marble-400 text-sm font-body hover:text-gold-400">{HOTEL_PHONE}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href={`mailto:${HOTEL_EMAIL}`} className="break-all text-marble-400 text-sm font-body hover:text-gold-400">{HOTEL_EMAIL}</a>
              </div>
              <div className="flex gap-3 pt-4 flex-wrap">
                <a href="#" className="w-10 h-10 rounded-full bg-midnight-800 flex items-center justify-center hover:bg-gold-400 hover:text-midnight-950 transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-midnight-800 flex items-center justify-center hover:bg-gold-400 hover:text-midnight-950 transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-midnight-800 flex items-center justify-center hover:bg-gold-400 hover:text-midnight-950 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-midnight-800 flex items-center justify-center hover:bg-gold-400 hover:text-midnight-950 transition-all">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-midnight-800 flex items-center justify-center hover:bg-gold-400 hover:text-midnight-950 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-400/10">
        <div className="royal-container grid grid-cols-1 items-center gap-4 py-6 text-center sm:grid-cols-2 lg:grid-cols-3 lg:text-left">
          <p className="order-3 text-xs font-body text-marble-500 sm:col-span-2 lg:order-1 lg:col-span-1 lg:text-left">
            © {new Date().getFullYear()} {HOTEL_NAME}. All rights reserved.
          </p>
          <div className="order-1 flex min-w-0 flex-col items-center gap-1 sm:col-span-2 lg:order-2 lg:col-span-1">
            <p className="font-display text-gold-400 text-sm tracking-wider">THE RAJMAHAL<span className="inline-block w-1.5"></span>GRAND</p>
            <p className="font-script text-gold-300/60 text-xs">✦ Your Royal Return Awaits ✦</p>
          </div>
          <div className="order-2 flex min-w-0 flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-marble-500 sm:col-span-2 lg:order-3 lg:col-span-1 lg:justify-end">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</Link>
            <Link href="/cancellation" className="hover:text-gold-400 transition-colors">Cancellation Policy</Link>
          </div>
        </div>
      </div>
      <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />
    </footer>
  );
}
