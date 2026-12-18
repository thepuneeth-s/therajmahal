"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Download,
  Eye,
  Edit,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { useRealtime } from "@/hooks/useRealtime";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(perPage),
        all: "true",
      });
      if (statusFilter !== "all") params.set("status", statusFilter);
      const res = await fetch(`/api/bookings?${params}`);
      const data = await res.json();
      setBookings(data.bookings || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  // Auto-refresh on booking changes
  useRealtime("bookings", {
    onInsert: () => fetchBookings(),
    onUpdate: () => fetchBookings(),
  });

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchBookings();
    } catch (err) {
      console.error("Failed to update booking:", err);
    }
  };

  const filtered = bookings.filter((b) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (b.booking_ref || "").toLowerCase().includes(q) ||
      (b.guest_name || "").toLowerCase().includes(q) ||
      (b.guest_email || "").toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Bookings Management</h1>
          <p className="text-marble-500 text-sm font-body">{total} total bookings</p>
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
            <Input placeholder="Search booking ref or guest name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            {["all", "confirmed", "pending", "checked-in", "checked-out", "cancelled"].map((s) => (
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
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-crimson-700" />
            </div>
          ) : (
            <table className="w-full min-w-[860px]">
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
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-marble-50 transition-colors">
                    <td className="p-4 text-sm font-heading text-crimson-700">{b.booking_ref || b.id?.slice(0, 8)}</td>
                    <td className="p-4">
                      <p className="text-sm font-heading text-midnight-800">{b.guest_name || "—"}</p>
                      <p className="text-xs text-marble-500 font-body">{b.guest_email || ""}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-body text-marble-700">{b.rooms?.name?.replace(/\s+#\d+$/, "") || "—"}</p>
                      {b.rooms?.name?.match(/#\d+$/)?.[0] && <p className="text-xs text-marble-500">Assigned {b.rooms.name.match(/#\d+$/)[0]}</p>}
                    </td>
                    <td className="p-4">
                      <p className="text-xs font-body text-midnight-700">
                        {b.check_in ? new Date(b.check_in).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—"}
                      </p>
                      <p className="text-xs text-marble-500 font-body">
                        {b.check_out ? new Date(b.check_out).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—"}
                      </p>
                    </td>
                    <td className="p-4">
                      <Badge variant={b.status === "confirmed" ? "confirmed" : b.status === "pending" ? "pending" : b.status === "cancelled" ? "cancelled" : "available"}>
                        {b.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant={b.payment_status === "paid" ? "available" : b.payment_status === "refunded" ? "maintenance" : "pending"}>
                        {b.payment_status || "pending"}
                      </Badge>
                    </td>
                    <td className="p-4 text-right text-sm font-display text-midnight-900">₹{(b.total_amount || 0).toLocaleString("en-IN")}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {b.status === "confirmed" && (
                          <button
                            onClick={() => handleStatusUpdate(b.id, "checked-in")}
                            className="p-1.5 rounded hover:bg-green-100 text-green-600 transition-colors"
                            title="Check In"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {b.status === "checked-in" && (
                          <button
                            onClick={() => handleStatusUpdate(b.id, "checked-out")}
                            className="p-1.5 rounded hover:bg-blue-100 text-blue-600 transition-colors"
                            title="Check Out"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {b.status !== "cancelled" && b.status !== "checked-out" && (
                          <button
                            onClick={() => handleStatusUpdate(b.id, "cancelled")}
                            className="p-1.5 rounded hover:bg-red-100 text-red-500 transition-colors"
                            title="Cancel"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-sm text-marble-500 font-body">No bookings found</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-marble-500 font-body">
            Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => (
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
      )}
    </div>
  );
}
