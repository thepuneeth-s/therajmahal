"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, User, Calendar, Crown, Phone } from "lucide-react";
import { Button } from "../ui/Button";
import { LogoModal, useLogoModal } from "../ui/LogoModal";
import { NAV_LINKS, HOTEL_NAME, HOTEL_PHONE } from "../../lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const logoModal = useLogoModal();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-midnight-950/95 backdrop-blur-md border-b border-gold-400/20">
      {/* Top Bar */}
      <div className="bg-crimson-700 text-marble-50 text-xs py-1.5 text-center font-body tracking-wider hidden md:block">
        <div className="royal-container flex items-center relative">
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            {HOTEL_PHONE}
          </span>
          <span className="absolute left-1/2 -translate-x-1/2 font-script text-sm text-gold-300">✦ Where Every Guest Is Maharaja ✦</span>
          <span className="ml-auto">reservations@rajmahalgrand.com</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="royal-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 group">
            <button onClick={logoModal.open} className="rounded-full overflow-hidden shadow-lg group-hover:scale-110 transition-transform cursor-pointer" style={{width:46,height:46}}>
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={46} height={46} className="w-full h-full object-cover" priority />
            </button>
            <Link href="/">
              <h1 className="font-display text-gold-400 text-lg leading-tight tracking-wider">
                RAJMAHAL
              </h1>
              <p className="text-marble-300 text-[10px] font-heading tracking-[0.3em] uppercase">
                Grand Hotels
              </p>
            </Link>
          </div>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-marble-200 hover:text-gold-400 font-heading text-sm tracking-wider uppercase transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-marble-200 hover:text-gold-400">
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            </Link>
            <Link href="/booking">
              <Button variant="gold" size="default" className="text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-marble-200 hover:text-gold-400 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-midnight-950 border-t border-gold-400/10 animate-slide-in">
          <div className="royal-container py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-marble-200 hover:text-gold-400 font-heading text-lg tracking-wider py-2 border-b border-midnight-800"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-4">
              <Link href="/login" className="flex-1">
                <Button variant="outline" className="w-full border-marble-400 text-marble-200">
                  Login
                </Button>
              </Link>
              <Link href="/booking" className="flex-1">
                <Button variant="gold" className="w-full">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
