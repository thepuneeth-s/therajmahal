"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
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
  LogOut,
  Menu,
  X,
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const logoModal = useLogoModal();
  const { user, profile, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  const adminName = profile?.full_name || user?.user_metadata?.full_name || "Administrator";
  const adminEmail = profile?.email || user?.email || "Admin account";

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      router.push("/");
    } catch (error) {
      setLogoutError(error.message || "Unable to sign out. Please try again.");
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 border-b border-gold-400/20 bg-midnight-950 px-4 text-marble-100 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin navigation"
          aria-expanded={mobileOpen}
          className="rounded-lg p-2 text-gold-300 hover:bg-midnight-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300"
        >
          <Menu className="h-5 w-5" />
        </button>
        <button onClick={logoModal.open} className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
          <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={36} height={36} className="h-full w-full object-cover" />
        </button>
        <div className="min-w-0">
          <p className="truncate font-display text-sm tracking-wider text-gold-300">THE RAJMAHAL GRAND</p>
          <p className="text-[10px] uppercase tracking-widest text-marble-400">Admin Panel</p>
        </div>
      </header>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close admin navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-midnight-950/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        id="admin-navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[min(18rem,88vw)] flex-col border-r border-gold-400/20 bg-midnight-950 text-marble-200 shadow-2xl transition-transform duration-300 lg:w-64 lg:translate-x-0 lg:shadow-none",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-gold-400/10 p-5 lg:p-6">
          <div className="flex min-w-0 items-center gap-3">
            <button onClick={logoModal.open} className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={40} height={40} className="h-full w-full object-cover" />
            </button>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="min-w-0">
              <h2 className="truncate font-display text-sm tracking-wider text-gold-400">RAJMAHAL</h2>
              <p className="text-[9px] uppercase tracking-wider text-marble-500">Admin Panel</p>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close admin navigation"
            className="rounded-lg p-2 text-marble-300 hover:bg-midnight-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-4 py-3 text-sm tracking-wide transition-colors",
                  isActive
                    ? "bg-crimson-700 text-marble-50 shadow-lg"
                    : "text-marble-300 hover:bg-midnight-800 hover:text-gold-300"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-gold-400/10 p-4">
          {logoutError && <p className="mb-3 text-xs text-red-300" role="alert">{logoutError}</p>}
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson-700">
              <Crown className="h-4 w-4 text-gold-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-marble-100">{adminName}</p>
              <p className="truncate text-xs text-marble-400" title={adminEmail}>{adminEmail}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm text-marble-200 hover:bg-midnight-800 hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>
      <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />
    </>
  );
}
