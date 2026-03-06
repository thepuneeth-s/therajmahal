"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Bell, Search, User, CalendarCheck, Heart, Crown, LogOut } from "lucide-react";
import { cn } from "../../lib/utils";
import { LogoModal, useLogoModal } from "../ui/LogoModal";

const dashboardLinks = [
  { label: "Dashboard", href: "/dashboard", icon: Crown },
  { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Loyalty", href: "/dashboard/loyalty", icon: Heart },
];

export default function DashboardHeader() {
  const pathname = usePathname();
  const logoModal = useLogoModal();

  return (
    <header className="bg-white border-b border-marble-200 sticky top-0 z-30">
      <div className="royal-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button onClick={logoModal.open} className="w-8 h-8 rounded-full overflow-hidden cursor-pointer hover:scale-110 transition-transform">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={32} height={32} className="w-full h-full object-cover" />
            </button>
            <Link href="/">
              <span className="font-display text-crimson-700 text-sm tracking-wider hidden sm:block">
                RAJMAHAL
              </span>
            </Link>
          </div>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />

          {/* Nav */}
          <div className="hidden md:flex items-center gap-1">
            {dashboardLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-heading tracking-wider transition-all",
                    isActive
                      ? "bg-crimson-700/10 text-crimson-700"
                      : "text-midnight-500 hover:text-crimson-700 hover:bg-marble-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full bg-marble-100 flex items-center justify-center hover:bg-marble-200 transition-colors relative">
              <Bell className="w-4 h-4 text-midnight-600" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-crimson-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center">
              <User className="w-4 h-4 text-midnight-950" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
