"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, User, Calendar, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "../ui/Button";
import { LogoModal, useLogoModal } from "../ui/LogoModal";
import { NAV_LINKS } from "../../lib/constants";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const logoModal = useLogoModal();
  const router = useRouter();
  const { user, profile, loading, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  const accountHref = profile?.role === "admin" ? "/admin" : "/dashboard";
  const accountLabel = profile?.role === "admin" ? "Admin Panel" : "My Account";

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      setIsOpen(false);
      router.push("/");
    } catch (error) {
      setLogoutError(error.message || "Unable to sign out. Please try again.");
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-midnight-950/95 backdrop-blur-md border-b border-gold-400/20">
      {/* Top Bar */}
      <div className="bg-crimson-700 py-1.5 font-body tracking-wide text-marble-50 sm:py-2">
        <div className="royal-container grid grid-cols-1 items-center gap-1 text-center md:grid-cols-[1fr_auto_1fr] md:gap-3 md:text-xs">
          <span className="hidden justify-self-start font-script text-[11px] text-gold-200 md:block lg:text-sm">
            ✦ A Legacy of Royal Hospitality ✦
          </span>
          <span className="font-script text-[10px] text-gold-300 sm:text-xs md:whitespace-nowrap md:text-sm">
            ✦ Where Every Guest Is Maharaja ✦
          </span>
          <span className="hidden justify-self-end font-script text-[11px] text-gold-200 md:block lg:text-sm">
            ✦ Your Palace, Your Story ✦
          </span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="royal-container">
        <div className="flex h-16 items-center justify-between sm:h-[4.5rem] xl:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 group">
            <button onClick={logoModal.open} className="h-10 w-10 cursor-pointer overflow-hidden rounded-full shadow-lg transition-transform group-hover:scale-110 sm:h-[46px] sm:w-[46px]">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={46} height={46} className="h-full w-full object-cover" priority />
            </button>
            <Link href="/">
              <h1 className="font-display text-base leading-tight tracking-wider text-gold-400 sm:text-lg">
                RAJMAHAL
              </h1>
              <p className="font-heading text-[9px] uppercase tracking-[0.25em] text-marble-300 sm:text-[10px] sm:tracking-[0.3em]">
                Grand Hotels
              </p>
            </Link>
          </div>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-5 2xl:gap-8">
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
          <div className="hidden xl:flex items-center gap-2 2xl:gap-3">
            {logoutError && <p className="max-w-40 text-xs text-red-300" role="alert">{logoutError}</p>}
            {!loading && user ? (
              <>
                <Link href={accountHref}>
                  <Button variant="ghost" size="sm" className="text-marble-200 hover:text-gold-400">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    {accountLabel}
                  </Button>
                </Link>
                <Button type="button" variant="ghost" size="sm" onClick={handleLogout} className="text-marble-200 hover:text-gold-400">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-marble-200 hover:text-gold-400">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
            <Link href="/booking">
              <Button variant="gold" size="default" className="text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="rounded-lg p-2 text-marble-200 transition-colors hover:bg-white/5 hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400 xl:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute inset-x-0 top-full border-t border-gold-400/15 bg-midnight-950/[.98] shadow-2xl backdrop-blur-xl animate-slide-in xl:hidden">
          <div className="royal-container max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain py-5 sm:max-h-[calc(100dvh-4.5rem)] sm:py-6">
            <div className="space-y-2 sm:space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block border-b border-midnight-800 py-2.5 font-heading text-base tracking-wider text-marble-200 transition-colors hover:text-gold-400 sm:py-3 sm:text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            {logoutError && <p className="text-sm text-red-300" role="alert">{logoutError}</p>}
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              {!loading && user ? (
                <>
                  <Link href={accountHref} onClick={() => setIsOpen(false)} className="flex-1">
                    <Button variant="outline" className="w-full border-marble-400 text-marble-200">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      {accountLabel}
                    </Button>
                  </Link>
                  <Button type="button" variant="outline" onClick={handleLogout} className="flex-1 border-marble-400 text-marble-200">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </Button>
                </>
              ) : (
                <Link href="/login" onClick={() => setIsOpen(false)} className="flex-1">
                  <Button variant="outline" className="w-full border-marble-400 text-marble-200">
                    Login
                  </Button>
                </Link>
              )}
              <Link href="/booking" className="flex-1">
                <Button variant="gold" className="w-full whitespace-nowrap">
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
