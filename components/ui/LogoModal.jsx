"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";

export function LogoModal({ isOpen, onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 99999 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-midnight-950/90 backdrop-blur-lg" />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-marble-200 hover:bg-white/20 hover:text-white transition-all z-10"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Logo */}
      <div
        className="relative z-10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-2 border-gold-400/30">
          <Image
            src="/rajmahal-logo.png"
            alt="The Rajmahal Grand Hotels"
            width={384}
            height={384}
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <p className="text-center mt-6 font-display text-gold-400 text-xl tracking-wider">
          THE RAJMAHAL GRAND
        </p>
        <p className="text-center font-script text-marble-300 text-lg mt-1">
          Where Every Guest Is Maharaja
        </p>
      </div>
    </div>,
    document.body
  );
}

export function useLogoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  return { isOpen, open, close };
}
