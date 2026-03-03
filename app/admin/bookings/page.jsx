"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  XCircle,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

const BOOKINGS = Array.from({ length: 20 }, (_, i) => ({
  id: `BK-2024-${String(150 - i).padStart(3, "0")}`,
  guest: ["Priya Sharma", "Rahul Verma", "Sarah Johnson", "Amit Patel", "Elena Romano", "Vikash Gupta", "Ananya Das", "James Wilson"][i % 8],
  email: ["priya@email.com", "rahul@email.com", "sarah@email.com", "amit@email.com", "elena@email.com", "vikash@email.com", "ananya@email.com", "james@email.com"][i % 8],
  room: ["Maharaja Suite", "Royal Heritage Room", "Diwan-i-Khas Suite", "Zenana Garden Room", "Palace Courtyard Suite"][i % 5],
  checkIn: `2024-12-${String(28 - (i % 15)).padStart(2, "0")}`,
  checkOut: `2024-12-${String(31 - (i % 15)).padStart(2, "0")}`,
  guests: [2, 1, 3, 2, 4][i % 5],
  status: ["confirmed", "confirmed", "pending", "confirmed", "cancelled", "confirmed", "completed"][i % 7],
  amount: [89700, 35700, 174500, 19900, 62700, 35700, 89700][i % 7],
  paymentStatus: ["paid", "paid", "pending", "paid", "refunded", "paid", "paid"][i % 7],
}));

export default function AdminBookingsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = BOOKINGS.filter((b) => {
    const matchesSearch = b.id.toLowerCase().includes(search.toLowerCase()) || b.guest.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Bookings Management</h1>
          <p className="text-marble-500 text-sm font-body">{BOOKINGS.length} total bookings</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-1" /> Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-gold-200/50">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
            <Input placeholder="Search booking ID or guest name..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["all", "confirmed", "pending", "completed", "cancelled"].map((s) => (
              <button
                key={s}
                onClick={() => { setStatusFilter(s); setPage(1); }}
                className={`px-3 py-2 rounded-lg text-xs font-heading capitalize transition-all ${
                  statusFilter === s ? "bg-crimson-700 text-marble-50" : "bg-marble-100 text-marble-600 hover:bg-marble-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-gold-200/50">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-marble-200 bg-marble-50">
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Booking</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Guest</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Room</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Dates</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Status</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Payment</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Amount</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-marble-100">
              {paginated.map((b) => (
                <tr key={b.id} className="hover:bg-marble-50 transition-colors">
                  <td className="p-4 text-sm font-heading text-crimson-700">{b.id}</td>
                  <td className="p-4">
                    <p className="text-sm font-heading text-midnight-800">{b.guest}</p>
                    <p className="text-xs text-marble-500 font-body">{b.email}</p>
                  </td>
                  <td className="p-4 text-sm font-body text-marble-700">{b.room}</td>
                  <td className="p-4">
                    <p className="text-xs font-body text-midnight-700">{new Date(b.checkIn).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</p>
                    <p className="text-xs text-marble-500 font-body">{new Date(b.checkOut).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</p>
                  </td>
                  <td className="p-4">
                    <Badge variant={b.status === "confirmed" ? "confirmed" : b.status === "pending" ? "pending" : b.status === "cancelled" ? "cancelled" : "available"}>
                      {b.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={b.paymentStatus === "paid" ? "available" : b.paymentStatus === "refunded" ? "maintenance" : "pending"}>
                      {b.paymentStatus}
                    </Badge>
                  </td>
                  <td className="p-4 text-right text-sm font-display text-midnight-900">₹{b.amount.toLocaleString()}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-marble-500 font-body">
          Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-8 h-8 rounded-lg text-sm font-heading ${
                page === i + 1 ? "bg-crimson-700 text-marble-50" : "text-marble-600 hover:bg-marble-100"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
