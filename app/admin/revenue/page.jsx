"use client";

import { useState, useEffect, useCallback } from "react";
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
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AdminRevenuePage() {
  const [period, setPeriod] = useState("year");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRevenue = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/revenue?period=${period}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Failed to fetch revenue:", err);
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => { fetchRevenue(); }, [fetchRevenue]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-crimson-700" />
      </div>
    );
  }

  if (!data) return null;

  const maxRevenue = Math.max(...(data.monthlyRevenue || []).map((m) => m.revenue), 1);

  const statCards = [
    { title: "Total Revenue", value: `₹${(data.totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign, color: "bg-green-50 text-green-700" },
    { title: "Avg Monthly", value: `₹${(data.avgRevenue / 100000).toFixed(1)}L`, icon: BarChart3, color: "bg-blue-50 text-blue-700" },
    { title: "Total Bookings", value: (data.totalBookings || 0).toLocaleString("en-IN"), icon: Calendar, color: "bg-purple-50 text-purple-700" },
    { title: "Avg. Booking Value", value: `₹${(data.avgBookingValue || 0).toLocaleString("en-IN")}`, icon: CreditCard, color: "bg-gold-50 text-gold-700" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Revenue & Reports</h1>
          <p className="text-marble-500 text-sm font-body">Financial overview and analytics</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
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
                </div>
                <p className="text-2xl font-display text-midnight-900">{stat.value}</p>
                <p className="text-xs text-marble-500 font-body mt-1">{stat.title}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Monthly Revenue Chart */}
        <Card className="xl:col-span-2 border-gold-200/50">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex min-w-0 items-end gap-2 overflow-x-auto h-56">
              {(data.monthlyRevenue || []).map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-heading text-marble-500">₹{(m.revenue / 100000).toFixed(1)}L</span>
                  <div
                    className="w-full bg-gradient-to-t from-crimson-700 to-crimson-500 rounded-t-md hover:from-crimson-800 hover:to-crimson-600 transition-all cursor-pointer relative group"
                    style={{ height: `${(m.revenue / maxRevenue) * 100}%`, minHeight: m.revenue > 0 ? "8px" : "2px" }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-midnight-900 text-marble-50 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-body">
                      {m.bookings} bookings
                    </div>
                  </div>
                  <span className="text-[10px] font-body text-marble-500">{m.month}</span>
                </div>
              ))}
              {(data.monthlyRevenue || []).length === 0 && (
                <p className="w-full text-center text-marble-500 font-body text-sm py-8">No revenue data</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Room Type */}
        <Card className="border-gold-200/50">
          <CardHeader>
            <CardTitle>Revenue by Room Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {(data.revenueByRoom || []).map((r) => (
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
            {(data.revenueByRoom || []).length === 0 && (
              <p className="text-sm text-marble-500 font-body text-center py-4">No data yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-gold-200/50">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(data.recentTransactions || []).map((txn) => (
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
                  {txn.type === "payment" ? "+" : "-"}₹{txn.amount.toLocaleString("en-IN")}
                </span>
              </div>
            ))}
            {(data.recentTransactions || []).length === 0 && (
              <p className="text-sm text-marble-500 font-body text-center py-4">No transactions yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
