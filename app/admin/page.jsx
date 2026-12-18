"use client";

import { useState, useEffect, useCallback } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CalendarDays,
  Users,
  Bed,
  Star,
  ArrowRight,
  Loader2,
  Crown,
  Mail,
  Clock3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useRealtime } from "@/hooks/useRealtime";
import { useAuth } from "@/hooks/useAuth";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(null);
  const { user, profile } = useAuth();

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  // Auto-refresh when bookings or rooms change
  useRealtime("bookings", {
    onInsert: () => fetchStats(),
    onUpdate: () => fetchStats(),
  });
  useRealtime("rooms", {
    onUpdate: () => fetchStats(),
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-crimson-700" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500 font-body">{error}</p>
      </div>
    );
  }

  const statCards = [
    {
      title: "Revenue (MTD)",
      value: `₹${(stats.monthlyRevenue || 0).toLocaleString("en-IN")}`,
      change: stats.monthlyBookings > 0 ? `${stats.monthlyBookings} bookings` : "No bookings",
      trend: "up",
      icon: DollarSign,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Total Bookings",
      value: (stats.totalBookings || 0).toLocaleString("en-IN"),
      change: `${stats.monthlyBookings || 0} this month`,
      trend: "up",
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Occupancy Rate",
      value: `${stats.occupancyRate || 0}%`,
      change: `${stats.occupiedRooms || 0}/${stats.totalRooms || 0} rooms`,
      trend: stats.occupancyRate > 50 ? "up" : "down",
      icon: Bed,
      color: "bg-purple-50 text-purple-700",
    },
    {
      title: "Avg. Rating",
      value: stats.avgRating || "0.0",
      change: `${stats.totalGuests || 0} guests`,
      trend: parseFloat(stats.avgRating) >= 4.0 ? "up" : "down",
      icon: Star,
      color: "bg-gold-50 text-gold-700",
    },
  ];

  const maxRevenue = Math.max(...(stats.monthlyChart || []).map((m) => m.revenue), 1);

  // Group rooms by type for room status
  const roomTypeMap = {};
  (stats.roomStats || []).forEach((room) => {
    const name = room.name || room.type;
    if (!roomTypeMap[name]) roomTypeMap[name] = { total: 0, occupied: 0, maintenance: 0 };
    roomTypeMap[name].total += 1;
    if (room.status === "occupied") roomTypeMap[name].occupied += 1;
    if (room.status === "maintenance") roomTypeMap[name].maintenance += 1;
  });
  const roomStatus = Object.entries(roomTypeMap).map(([type, data]) => ({ type, ...data }));
  const adminName = profile?.full_name || user?.user_metadata?.full_name || "Hotel Administrator";
  const adminEmail = profile?.email || user?.email || "Admin account";
  const loyaltyTier = profile?.loyalty_tier || "Bronze";
  const dateFormatter = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const timeFormatter = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-midnight-800 bg-gradient-to-br from-midnight-950 via-midnight-900 to-crimson-950 text-marble-50 shadow-xl">
      <CardContent className="flex flex-col gap-5 p-4 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold-300/50 bg-gold-400/10">
              <Crown className="h-7 w-7 text-gold-300" />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-300">The Rajmahal Grand · Administration</p>
              <h1 className="mt-1 truncate font-display text-2xl text-white">{adminName}</h1>
              <p className="mt-1 flex items-center gap-2 text-sm text-marble-300">
                <Mail className="h-4 w-4 shrink-0 text-gold-300" />
                <span className="truncate">{adminEmail}</span>
              </p>
            </div>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:flex">
            <div className="rounded-xl border border-gold-300/25 bg-white/5 px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-marble-300">Loyalty level</p>
              <p className="mt-1 flex items-center gap-2 font-heading text-gold-200">
                <Crown className="h-4 w-4" /> {loyaltyTier}
              </p>
              <p className="mt-1 text-xs text-marble-300">{Number(profile?.loyalty_points || 0).toLocaleString("en-IN")} points</p>
            </div>
            <div className="min-w-0 rounded-xl border border-gold-300/25 bg-white/5 px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-marble-300">India · Live local time</p>
              <p className="mt-1 flex items-center gap-2 font-heading text-white">
                <Clock3 className="h-4 w-4 text-gold-300" />
                {currentTime ? timeFormatter.format(currentTime) : "Loading time"}
              </p>
              <p className="mt-1 text-xs text-marble-300">
                {currentTime ? dateFormatter.format(currentTime) : " "}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Dashboard</h1>
          <p className="text-marble-500 text-sm font-body">Welcome back, {adminName}. Here&apos;s your hotel overview.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-gold-200/50">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-heading ${stat.trend === "up" ? "text-green-600" : "text-red-500"}`}>
                    {stat.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-display text-midnight-900">{stat.value}</p>
                <p className="text-xs text-marble-500 font-body mt-1">{stat.title}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Two Column */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Revenue Chart */}
        <Card className="xl:col-span-2 border-gold-200/50">
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Revenue Overview</CardTitle>
            <span className="text-sm text-marble-500 font-body">Last 6 Months</span>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 min-w-0 items-end justify-between gap-2 overflow-x-auto sm:gap-4">
              {(stats.monthlyChart || []).map((d) => (
                <div key={d.month} className="flex min-w-10 flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-heading text-marble-500">₹{(d.revenue / 100000).toFixed(1)}L</span>
                  <div
                    className="w-full bg-gradient-to-t from-crimson-700 to-crimson-500 rounded-t-lg transition-all hover:from-crimson-800 hover:to-crimson-600"
                    style={{ height: `${(d.revenue / maxRevenue) * 100}%`, minHeight: d.revenue > 0 ? "8px" : "2px" }}
                  />
                  <span className="text-xs font-body text-marble-500">{d.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Room Status */}
        <Card className="border-gold-200/50">
          <CardHeader>
            <CardTitle>Room Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {roomStatus.length === 0 ? (
              <p className="text-sm text-marble-500 font-body text-center py-4">No rooms found</p>
            ) : (
              roomStatus.map((room) => {
                const available = room.total - room.occupied - room.maintenance;
                const occupancyPct = room.total > 0 ? (room.occupied / room.total) * 100 : 0;
                return (
                  <div key={room.type}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="max-w-[60%] truncate break-words text-xs font-heading text-midnight-800">{room.type}</span>
                      <span className="text-xs text-marble-500 font-body">{room.occupied}/{room.total}</span>
                    </div>
                    <div className="w-full bg-marble-200 rounded-full h-2">
                      <div className="bg-crimson-700 h-2 rounded-full" style={{ width: `${occupancyPct}%` }} />
                    </div>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[10px] text-green-600 font-body">{available} available</span>
                      {room.maintenance > 0 && (
                        <span className="text-[10px] text-orange-500 font-body">{room.maintenance} maintenance</span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card className="border-gold-200/50">
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Recent Bookings</CardTitle>
          <a href="/admin/bookings" className="text-sm text-crimson-700 font-heading hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </a>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-marble-200">
                  <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Booking ID</th>
                  <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Guest</th>
                  <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Room</th>
                  <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Check-in</th>
                  <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Status</th>
                  <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider pb-3">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-marble-100">
                {(stats.recentBookings || []).slice(0, 5).map((booking) => (
                  <tr key={booking.id} className="hover:bg-marble-50 transition-colors">
                    <td className="py-3 text-sm font-heading text-crimson-700">{booking.booking_ref || booking.id?.slice(0, 8)}</td>
                    <td className="py-3 text-sm font-body text-midnight-800">{booking.guest_name || "—"}</td>
                    <td className="py-3 text-sm font-body text-marble-600">{booking.rooms?.name || "—"}</td>
                    <td className="py-3 text-sm font-body text-marble-600">
                      {booking.check_in ? new Date(booking.check_in).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—"}
                    </td>
                    <td className="py-3">
                      <Badge variant={booking.status === "confirmed" ? "confirmed" : booking.status === "pending" ? "pending" : "cancelled"}>
                        {booking.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-right text-sm font-display text-midnight-900">
                      ₹{(booking.total_amount || 0).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
                {(stats.recentBookings || []).length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-sm text-marble-500 font-body">No bookings yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
