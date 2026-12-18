"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CreditCard,
  Crown,
  Star,
  ArrowRight,
  Bed,
  Clock,
  Gift,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import useAuthStore from "@/stores/authStore";
import { REWARDS } from "@/lib/loyalty-rewards";

const TIER_COLORS = {
  Bronze: "text-amber-700 bg-amber-100",
  Silver: "text-gray-600 bg-gray-200",
  Gold: "text-gold-600 bg-gold-100",
  Platinum: "text-purple-600 bg-purple-100",
};

export default function DashboardPage() {
  const { user, profile } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const res = await fetch(`/api/bookings?userId=${user.id}`);
        const data = await res.json();
        if (res.ok) setBookings(Array.isArray(data) ? data : data.bookings || []);
      } catch (err) {
        console.error("Failed to load bookings:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "Guest";
  const tier = profile?.loyalty_tier || "Bronze";
  const points = profile?.loyalty_points || 0;
  const availableRewards = REWARDS.filter((reward) => reward.available && points >= reward.points).length;
  const totalStays = profile?.total_stays || 0;
  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    : "";

  const now = new Date().toISOString().split("T")[0];
  const upcoming = bookings.filter(
    (b) => b.check_in >= now && (b.status === "confirmed" || b.status === "pending")
  );
  const recent = bookings.filter(
    (b) => b.check_out < now || b.status === "checked-out"
  ).slice(0, 3);
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-midnight-900 via-midnight-800 to-crimson-900 rounded-2xl p-8 text-marble-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern-royal.svg')]" />
        <div className="relative z-10">
          <p className="text-gold-400 font-body text-sm mb-1 uppercase tracking-wider">Welcome back</p>
          <h1 className="font-display text-3xl md:text-4xl text-marble-50 mb-2">{displayName}</h1>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <span className={`px-3 py-1 rounded-full text-xs font-heading ${TIER_COLORS[tier]}`}>
              <Crown className="w-3 h-3 inline mr-1" />
              {tier} Member
            </span>
            <span className="text-marble-400 text-sm font-body">
              <Star className="w-4 h-4 inline mr-1 text-gold-400" />
              {points.toLocaleString('en-IN')} points
            </span>
            <span className="text-marble-400 text-sm font-body">
              <Bed className="w-4 h-4 inline mr-1" />
              {totalStays} stays
            </span>
            {memberSince && (
            <span className="text-marble-400 text-sm font-body">
              <Clock className="w-4 h-4 inline mr-1" />
              Member since {memberSince}
            </span>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-gold-200/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-crimson-50 rounded-xl flex items-center justify-center">
              <CalendarDays className="w-6 h-6 text-crimson-700" />
            </div>
            <div>
              <p className="text-xs text-marble-500 font-body">Upcoming</p>
              <p className="text-2xl font-display text-midnight-900">{upcoming.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gold-200/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <Bed className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <p className="text-xs text-marble-500 font-body">Total Stays</p>
              <p className="text-2xl font-display text-midnight-900">{totalStays}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gold-200/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-gold-600" />
            </div>
            <div>
              <p className="text-xs text-marble-500 font-body">Loyalty Points</p>
              <p className="text-2xl font-display text-midnight-900">{points.toLocaleString('en-IN')}</p>
            </div>
          </CardContent>
        </Card>
        <Link href="/dashboard/loyalty" aria-label="View available rewards">
          <Card className="h-full border-gold-200/50 transition-shadow hover:shadow-md">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                <Gift className="w-6 h-6 text-purple-700" />
              </div>
              <div>
                <p className="text-xs text-marble-500 font-body">Rewards Available</p>
                <p className="text-2xl font-display text-midnight-900">{availableRewards}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Two Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Booking */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-midnight-900">Upcoming Booking</h2>
            <Link href="/dashboard/bookings" className="text-crimson-700 text-sm font-heading hover:underline inline-flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <Card className="border-gold-200/50">
              <CardContent className="p-12 text-center">
                <div className="inline-block w-8 h-8 border-3 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-3" />
                <p className="text-marble-500 font-body">Loading bookings...</p>
              </CardContent>
            </Card>
          ) : upcoming.length > 0 ? (
            upcoming.slice(0, 2).map((booking) => (
              <Card key={booking.id} className="overflow-hidden border-gold-200/50">
                <div className="flex flex-col md:flex-row">
                  {(booking.rooms?.thumbnail || booking.rooms?.images?.[0]) && (
                  <div className="md:w-64 h-48 md:h-auto relative">
                    <Image
                      src={booking.rooms?.thumbnail || booking.rooms?.images?.[0]}
                      alt={booking.rooms?.name || "Room"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 256px"
                    />
                    <Badge variant="confirmed" className="absolute top-3 left-3">
                      {booking.status}
                    </Badge>
                  </div>
                  )}
                  <CardContent className="p-6 flex-1">
                    <h3 className="font-display text-xl text-midnight-900 mb-1">{booking.rooms?.name || "Room"}</h3>
                    <p className="text-sm text-marble-500 font-body mb-4">Booking Ref: {booking.booking_ref || booking.id}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-marble-500 uppercase tracking-wider">Check-in</p>
                        <p className="font-heading text-midnight-900">{new Date(booking.check_in).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                      </div>
                      <div>
                        <p className="text-xs text-marble-500 uppercase tracking-wider">Check-out</p>
                        <p className="font-heading text-midnight-900">{new Date(booking.check_out).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-display text-crimson-700">₹{(booking.total_amount || 0).toLocaleString()}</p>
                      <Link href={`/dashboard/bookings/${booking.id}`}>
                        <Button variant="outline" size="sm">
                          View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))
          ) : (
            <Card className="border-gold-200/50">
              <CardContent className="p-12 text-center">
                <CalendarDays className="w-12 h-12 text-marble-400 mx-auto mb-3" />
                <p className="text-marble-500 font-body mb-4">No upcoming bookings</p>
                <Link href="/rooms">
                  <Button variant="gold">Book a Room</Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {/* Recent Bookings */}
          <h2 className="font-display text-xl text-midnight-900 mt-8">Recent Stays</h2>
          <div className="space-y-3">
            {recent.length > 0 ? recent.map((booking) => (
              <Card key={booking.id} className="border-gold-200/50 hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-marble-200 rounded-lg flex items-center justify-center">
                      <Bed className="w-5 h-5 text-midnight-600" />
                    </div>
                    <div>
                      <p className="font-heading text-midnight-900">{booking.rooms?.name || "Room"}</p>
                      <p className="text-xs text-marble-500 font-body">
                        {new Date(booking.check_in).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        {" – "}
                        {new Date(booking.check_out).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-midnight-900">₹{(booking.total_amount || 0).toLocaleString('en-IN')}</p>
                    <Badge variant="available" className="text-xs">{booking.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            )) : (
              <p className="text-marble-500 font-body text-sm text-center py-4">No past stays yet</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Loyalty Card */}
          <Card className="bg-gradient-to-br from-midnight-900 to-midnight-800 text-marble-50 border-0 overflow-hidden relative">
            <div className="absolute inset-0 opacity-5 bg-[url('/pattern-royal.svg')]" />
            <CardContent className="p-6 relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gold-400 font-display text-lg">Royal Rewards</span>
                <Crown className="w-6 h-6 text-gold-400" />
              </div>
              <p className="text-3xl font-display text-marble-50 mb-1">
                {points.toLocaleString('en-IN')}
              </p>
              <p className="text-marble-400 text-sm font-body mb-4">Available Points</p>
              <div className="w-full bg-marble-50/10 rounded-full h-2 mb-2">
                <div className="bg-gold-400 h-2 rounded-full" style={{ width: "70%" }} />
              </div>
              <p className="text-xs text-marble-400 font-body">750 pts to Platinum</p>
              <Link href="/dashboard/loyalty">
                <Button variant="gold" size="sm" className="w-full mt-4">
                  View Rewards
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-gold-200/50">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: "Book a Room", href: "/rooms", icon: Bed },
                { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarDays },
                { label: "Payment History", href: "/dashboard/profile#payments", icon: CreditCard },
                { label: "Edit Profile", href: "/dashboard/profile", icon: MapPin },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href}>
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-marble-100 transition-colors cursor-pointer group">
                    <Icon className="w-5 h-5 text-marble-500 group-hover:text-crimson-700 transition-colors" />
                    <span className="font-heading text-sm text-midnight-800">{label}</span>
                    <ChevronRight className="w-4 h-4 text-marble-400 ml-auto group-hover:text-crimson-700 transition-colors" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Special Offer */}
          <Card className="border-gold-200/50 bg-gradient-to-br from-crimson-50 to-marble-50">
            <CardContent className="p-6 text-center">
              <Gift className="w-10 h-10 text-crimson-700 mx-auto mb-3" />
              <h3 className="font-display text-lg text-midnight-900 mb-1">Gold Member Offer</h3>
              <p className="text-sm text-marble-600 font-body mb-4">
                Enjoy 15% off your next weekend stay
              </p>
              <Link href="/offers">
                <Button variant="default" size="sm">Claim Offer</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
