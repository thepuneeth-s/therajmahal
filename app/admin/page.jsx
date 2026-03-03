"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CalendarDays,
  Users,
  Bed,
  Star,
  ArrowRight,
  MoreHorizontal,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const STATS = [
  { title: "Revenue (MTD)", value: "₹28,45,000", change: "+12.5%", trend: "up", icon: DollarSign, color: "bg-green-50 text-green-700" },
  { title: "Bookings (MTD)", value: "142", change: "+8.3%", trend: "up", icon: CalendarDays, color: "bg-blue-50 text-blue-700" },
  { title: "Occupancy Rate", value: "87%", change: "+3.2%", trend: "up", icon: Bed, color: "bg-purple-50 text-purple-700" },
  { title: "Avg. Rating", value: "4.9", change: "-0.1", trend: "down", icon: Star, color: "bg-gold-50 text-gold-700" },
];

const RECENT_BOOKINGS = [
  { id: "BK-2024-150", guest: "Priya Sharma", room: "Maharaja Suite", checkIn: "Dec 28", status: "confirmed", amount: "₹89,700" },
  { id: "BK-2024-149", guest: "Rahul Verma", room: "Royal Heritage Room", checkIn: "Dec 27", status: "pending", amount: "₹35,700" },
  { id: "BK-2024-148", guest: "Sarah Johnson", room: "Diwan-i-Khas Suite", checkIn: "Dec 26", status: "confirmed", amount: "₹1,74,500" },
  { id: "BK-2024-147", guest: "Amit Patel", room: "Zenana Garden Room", checkIn: "Dec 26", status: "confirmed", amount: "₹19,900" },
  { id: "BK-2024-146", guest: "Elena Romano", room: "Palace Courtyard Suite", checkIn: "Dec 25", status: "cancelled", amount: "₹62,700" },
];

const ROOM_STATUS = [
  { type: "Maharaja Suite", total: 8, occupied: 7, maintenance: 0 },
  { type: "Royal Heritage Room", total: 25, occupied: 22, maintenance: 1 },
  { type: "Palace Courtyard Suite", total: 15, occupied: 13, maintenance: 0 },
  { type: "Zenana Garden Room", total: 30, occupied: 26, maintenance: 2 },
  { type: "Diwan-i-Khas Grand Suite", total: 5, occupied: 4, maintenance: 0 },
];

// Simplified chart data representation
const REVENUE_DATA = [
  { month: "Jul", value: 22 },
  { month: "Aug", value: 25 },
  { month: "Sep", value: 20 },
  { month: "Oct", value: 28 },
  { month: "Nov", value: 32 },
  { month: "Dec", value: 28 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Dashboard</h1>
          <p className="text-marble-500 text-sm font-body">Welcome back, Admin. Here's your hotel overview.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-marble-500 font-body">
          <CalendarDays className="w-4 h-4" />
          {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-gold-200/50">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-heading ${
                    stat.trend === "up" ? "text-green-600" : "text-red-500"
                  }`}>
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border-gold-200/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Revenue Overview</CardTitle>
            <select className="text-sm border border-marble-200 rounded-lg px-3 py-1 font-body text-marble-600">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </CardHeader>
          <CardContent>
            {/* Simple bar chart */}
            <div className="flex items-end gap-4 h-48 justify-between">
              {REVENUE_DATA.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-heading text-marble-500">₹{d.value}L</span>
                  <div
                    className="w-full bg-gradient-to-t from-crimson-700 to-crimson-500 rounded-t-lg transition-all hover:from-crimson-800 hover:to-crimson-600"
                    style={{ height: `${(d.value / 35) * 100}%` }}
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
            {ROOM_STATUS.map((room) => {
              const available = room.total - room.occupied - room.maintenance;
              const occupancyPct = (room.occupied / room.total) * 100;
              return (
                <div key={room.type}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-heading text-midnight-800 truncate max-w-[60%]">{room.type}</span>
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
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card className="border-gold-200/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Bookings</CardTitle>
          <a href="/admin/bookings" className="text-sm text-crimson-700 font-heading hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </a>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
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
                {RECENT_BOOKINGS.map((booking) => (
                  <tr key={booking.id} className="hover:bg-marble-50 transition-colors">
                    <td className="py-3 text-sm font-heading text-crimson-700">{booking.id}</td>
                    <td className="py-3 text-sm font-body text-midnight-800">{booking.guest}</td>
                    <td className="py-3 text-sm font-body text-marble-600">{booking.room}</td>
                    <td className="py-3 text-sm font-body text-marble-600">{booking.checkIn}</td>
                    <td className="py-3">
                      <Badge variant={booking.status === "confirmed" ? "confirmed" : booking.status === "pending" ? "pending" : "cancelled"}>
                        {booking.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-right text-sm font-display text-midnight-900">{booking.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
