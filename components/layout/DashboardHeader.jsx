"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Bell, User, CalendarCheck, Heart, Crown, LogOut, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { LogoModal, useLogoModal } from "../ui/LogoModal";
import { useAuth } from "@/hooks/useAuth";

const dashboardLinks = [
  { label: "Dashboard", href: "/dashboard", icon: Crown },
  { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Loyalty", href: "/dashboard/loyalty", icon: Heart },
];

export default function DashboardHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, logout } = useAuth();
  const logoModal = useLogoModal();
  const [activity, setActivity] = useState([]);
  const [activityLoading, setActivityLoading] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    if (!user?.id) {
      setActivity([]);
      return;
    }

    let active = true;
    setActivityLoading(true);

    Promise.all([
      fetch("/api/bookings?limit=5").then((response) => response.ok ? response.json() : null),
      fetch("/api/loyalty?limit=5").then((response) => response.ok ? response.json() : null),
    ])
      .then(([bookingData, loyaltyData]) => {
        if (!active) return;
        const bookings = bookingData?.bookings || [];
        const transactions = loyaltyData?.transactions || [];
        const items = [
          ...bookings.map((booking) => ({
            id: `booking-${booking.id}`,
            title: `${booking.rooms?.name || "Booking"} · ${booking.status}`,
            detail: `Check-in ${new Date(`${booking.check_in}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`,
            href: "/dashboard/bookings",
            date: booking.created_at,
          })),
          ...transactions.map((transaction) => ({
            id: `loyalty-${transaction.id}`,
            title: `${Math.abs(transaction.points).toLocaleString("en-IN")} points ${transaction.points < 0 ? "redeemed" : "earned"}`,
            detail: transaction.description || "Loyalty activity",
            href: "/dashboard/loyalty",
            date: transaction.created_at,
          })),
        ];
        items.sort((left, right) => new Date(right.date) - new Date(left.date));
        setActivity(items.slice(0, 5));
      })
      .catch(() => {
        if (active) setActivity([]);
      })
      .finally(() => {
        if (active) setActivityLoading(false);
      });

    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => {
    setActivityOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      setLogoutError(error.message || "Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  };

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
            <div className="relative">
              <button
                type="button"
                aria-label="Recent activity"
                aria-expanded={activityOpen}
                onClick={() => setActivityOpen((open) => !open)}
                className="w-9 h-9 rounded-full bg-marble-100 flex items-center justify-center hover:bg-marble-200 transition-colors relative"
              >
                <Bell className="w-4 h-4 text-midnight-600" />
                {activity.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-crimson-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {activity.length}
                  </span>
                )}
              </button>
              {activityOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-marble-200 bg-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-marble-200 px-4 py-3">
                    <h2 className="font-heading text-sm text-midnight-900">Recent Activity</h2>
                    <button
                      type="button"
                      aria-label="Close recent activity"
                      onClick={() => setActivityOpen(false)}
                      className="rounded p-1 text-marble-500 hover:bg-marble-100 hover:text-midnight-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {activityLoading ? (
                      <p className="px-4 py-6 text-center text-sm text-marble-500">Loading activity...</p>
                    ) : activity.length ? (
                      activity.map((item) => (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => setActivityOpen(false)}
                          className="block border-b border-marble-100 px-4 py-3 last:border-0 hover:bg-marble-50"
                        >
                          <p className="font-heading text-sm capitalize text-midnight-900">{item.title}</p>
                          <p className="mt-1 truncate text-xs text-marble-500">{item.detail}</p>
                        </Link>
                      ))
                    ) : (
                      <p className="px-4 py-6 text-center text-sm text-marble-500">No recent activity yet.</p>
                    )}
                  </div>
                  <Link
                    href="/dashboard/bookings"
                    onClick={() => setActivityOpen(false)}
                    className="block border-t border-marble-200 px-4 py-3 text-center text-xs font-heading text-crimson-700 hover:bg-marble-50"
                  >
                    View bookings
                  </Link>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={accountOpen}
                onClick={() => {
                  setActivityOpen(false);
                  setAccountOpen((open) => !open);
                  setLogoutError("");
                }}
                className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center hover:ring-2 hover:ring-gold-400/50 transition-shadow"
              >
                <User className="w-4 h-4 text-midnight-950" />
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-marble-200 bg-white p-2 shadow-xl">
                  <div className="border-b border-marble-200 px-3 py-2">
                    <p className="truncate font-heading text-sm text-midnight-900">
                      {profile?.full_name || "Your account"}
                    </p>
                    <p className="truncate font-body text-xs text-marble-500">{user?.email}</p>
                  </div>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-heading text-midnight-700 hover:bg-marble-100"
                  >
                    <User className="h-4 w-4" />Profile
                  </Link>
                  {logoutError && <p role="alert" className="px-3 py-2 text-xs text-crimson-700">{logoutError}</p>}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-heading text-crimson-700 hover:bg-crimson-50 disabled:opacity-60"
                  >
                    <LogOut className="h-4 w-4" />{loggingOut ? "Signing out..." : "Sign Out"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
