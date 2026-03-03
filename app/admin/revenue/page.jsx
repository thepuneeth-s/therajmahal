"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Calendar,
  Download,
  CreditCard,
  Wallet,
  BarChart3,
  PieChart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 1850000, bookings: 98 },
  { month: "Feb", revenue: 2100000, bookings: 112 },
  { month: "Mar", revenue: 2450000, bookings: 128 },
  { month: "Apr", revenue: 1920000, bookings: 105 },
  { month: "May", revenue: 1650000, bookings: 89 },
  { month: "Jun", revenue: 1380000, bookings: 76 },
  { month: "Jul", revenue: 2200000, bookings: 118 },
  { month: "Aug", revenue: 2500000, bookings: 132 },
  { month: "Sep", revenue: 2050000, bookings: 110 },
  { month: "Oct", revenue: 2800000, bookings: 148 },
  { month: "Nov", revenue: 3200000, bookings: 165 },
  { month: "Dec", revenue: 2845000, bookings: 142 },
];

const REVENUE_BY_ROOM = [
  { room: "Maharaja Suite", revenue: 8500000, pct: 32, color: "bg-crimson-600" },
  { room: "Diwan-i-Khas Grand", revenue: 5200000, pct: 20, color: "bg-gold-500" },
  { room: "Palace Courtyard", revenue: 4800000, pct: 18, color: "bg-peacock-600" },
  { room: "Royal Heritage", revenue: 4500000, pct: 17, color: "bg-midnight-600" },
  { room: "Zenana Garden", revenue: 3450000, pct: 13, color: "bg-saffron-500" },
];

const REVENUE_BY_SOURCE = [
  { source: "Direct Bookings", amount: 15800000, pct: 60 },
  { source: "OTAs (MakeMyTrip, etc)", amount: 5250000, pct: 20 },
  { source: "Corporate", amount: 3940000, pct: 15 },
  { source: "Travel Agents", amount: 1310000, pct: 5 },
];

const RECENT_TRANSACTIONS = [
  { id: "TXN-001", guest: "Priya Sharma", amount: 89700, type: "payment", date: "Dec 28, 2024", method: "Credit Card" },
  { id: "TXN-002", guest: "Rahul Verma", amount: 35700, type: "payment", date: "Dec 27, 2024", method: "UPI" },
  { id: "TXN-003", guest: "Elena Romano", amount: 62700, type: "refund", date: "Dec 26, 2024", method: "Credit Card" },
  { id: "TXN-004", guest: "Sarah Johnson", amount: 174500, type: "payment", date: "Dec 26, 2024", method: "Bank Transfer" },
  { id: "TXN-005", guest: "Amit Patel", amount: 19900, type: "payment", date: "Dec 25, 2024", method: "Debit Card" },
];

const maxRevenue = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));

export default function AdminRevenuePage() {
  const [period, setPeriod] = useState("year");

  const totalRevenue = MONTHLY_REVENUE.reduce((sum, m) => sum + m.revenue, 0);
  const avgRevenue = totalRevenue / 12;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Revenue & Reports</h1>
          <p className="text-marble-500 text-sm font-body">Financial overview and analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="text-sm border border-marble-200 rounded-lg px-3 py-2 font-body"
          >
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" /> Export Report
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Revenue", value: `₹${(totalRevenue / 100000).toFixed(1)}L`, change: "+18.5%", trend: "up", icon: DollarSign, color: "bg-green-50 text-green-700" },
          { title: "Avg Monthly", value: `₹${(avgRevenue / 100000).toFixed(1)}L`, change: "+5.2%", trend: "up", icon: BarChart3, color: "bg-blue-50 text-blue-700" },
          { title: "Total Bookings", value: "1,323", change: "+12.3%", trend: "up", icon: Calendar, color: "bg-purple-50 text-purple-700" },
          { title: "Avg. Booking Value", value: "₹20,050", change: "+3.8%", trend: "up", icon: CreditCard, color: "bg-gold-50 text-gold-700" },
        ].map((stat) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue Chart */}
        <Card className="lg:col-span-2 border-gold-200/50">
          <CardHeader>
            <CardTitle>Monthly Revenue (2024)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-56">
              {MONTHLY_REVENUE.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-heading text-marble-500">₹{(m.revenue / 100000).toFixed(1)}L</span>
                  <div
                    className="w-full bg-gradient-to-t from-crimson-700 to-crimson-500 rounded-t-md hover:from-crimson-800 hover:to-crimson-600 transition-all cursor-pointer relative group"
                    style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-midnight-900 text-marble-50 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-body">
                      {m.bookings} bookings
                    </div>
                  </div>
                  <span className="text-[10px] font-body text-marble-500">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Room Type */}
        <Card className="border-gold-200/50">
          <CardHeader>
            <CardTitle>Revenue by Room Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {REVENUE_BY_ROOM.map((r) => (
              <div key={r.room}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-heading text-midnight-800">{r.room}</span>
                  <span className="text-xs text-marble-500 font-body">{r.pct}%</span>
                </div>
                <div className="w-full bg-marble-200 rounded-full h-2.5">
                  <div className={`${r.color} h-2.5 rounded-full`} style={{ width: `${r.pct}%` }} />
                </div>
                <p className="text-[10px] text-marble-500 font-body mt-1">₹{(r.revenue / 100000).toFixed(1)}L</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Sources */}
        <Card className="border-gold-200/50">
          <CardHeader>
            <CardTitle>Revenue Sources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {REVENUE_BY_SOURCE.map((s) => (
              <div key={s.source} className="flex items-center justify-between p-3 bg-marble-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-crimson-100 rounded-lg flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-crimson-700" />
                  </div>
                  <div>
                    <p className="text-sm font-heading text-midnight-800">{s.source}</p>
                    <p className="text-xs text-marble-500 font-body">{s.pct}% of total</p>
                  </div>
                </div>
                <p className="font-display text-sm text-midnight-900">₹{(s.amount / 100000).toFixed(1)}L</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-gold-200/50">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {RECENT_TRANSACTIONS.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between p-3 hover:bg-marble-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${txn.type === "payment" ? "bg-green-100" : "bg-red-100"}`}>
                      {txn.type === "payment" ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-heading text-midnight-800">{txn.guest}</p>
                      <p className="text-xs text-marble-500 font-body">{txn.date} • {txn.method}</p>
                    </div>
                  </div>
                  <span className={`font-display text-sm ${txn.type === "payment" ? "text-green-600" : "text-red-600"}`}>
                    {txn.type === "payment" ? "+" : "-"}₹{txn.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
