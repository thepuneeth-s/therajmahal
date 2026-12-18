"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "../../lib/utils";
import { LogoModal, useLogoModal } from "../ui/LogoModal";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  Users,
  DollarSign,
  Tag,
  Star,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Crown,
} from "lucide-react";

const sidebarLinks = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
  { label: "Guests", href: "/admin/guests", icon: Users },
  { label: "Revenue", href: "/admin/revenue", icon: DollarSign },
  { label: "Offers", href: "/admin/offers", icon: Tag },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const logoModal = useLogoModal();
  const { user, profile } = useAuth();
  const adminName = profile?.full_name || user?.user_metadata?.full_name || "Administrator";
  const adminEmail = profile?.email || user?.email || "Admin account";

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-midnight-950 border-r border-gold-400/20 z-40 transition-all duration-300 flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-6 border-b border-gold-400/10">
        <div className="flex items-center gap-3">
          <button onClick={logoModal.open} className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 cursor-pointer hover:scale-110 transition-transform">
            <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={40} height={40} className="w-full h-full object-cover" />
          </button>
          {!collapsed && (
            <Link href="/admin">
              <h2 className="font-display text-gold-400 text-sm tracking-wider">RAJMAHAL</h2>
              <p className="text-marble-500 text-[9px] tracking-wider uppercase">Admin Panel</p>
            </Link>
          )}
        </div>
        <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-heading tracking-wider transition-all",
                isActive
                  ? "bg-crimson-700 text-marble-50 shadow-lg"
                  : "text-marble-400 hover:text-gold-400 hover:bg-midnight-800"
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Admin Info */}
      <div className="p-4 border-t border-gold-400/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-crimson-700 rounded-full flex items-center justify-center">
            <Crown className="w-4 h-4 text-gold-400" />
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-marble-200 text-sm font-heading truncate">{adminName}</p>
              <p className="text-marble-500 text-xs truncate" title={adminEmail}>{adminEmail}</p>
            </div>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-24 w-6 h-6 bg-gold-400 rounded-full flex items-center justify-center text-midnight-950 shadow-lg hover:bg-gold-300 transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </button>
    </aside>
  );
}
