"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Search,
  Filter,
  ChevronRight,
  Bed,
  ArrowRight,
  Download,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import useAuthStore from "@/stores/authStore";

const STATUS_MAP = {
  all: "All Bookings",
  confirmed: "Confirmed",
  pending: "Pending",
  "checked-out": "Completed",
  cancelled: "Cancelled",
};

export default function BookingsPage() {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadBookings() {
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
    loadBookings();
  }, [user]);

  const filtered = bookings.filter((b) => {
    const matchesFilter = filter === "all" || b.status === filter;
    const matchesSearch =
      (b.booking_ref || "").toLowerCase().includes(search.toLowerCase()) ||
      (b.rooms?.name || "").toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">My Bookings</h1>
          <p className="text-marble-500 text-sm font-body">Manage and view all your reservations</p>
        </div>
        <Link href="/rooms">
          <Button variant="gold">
            <Bed className="w-4 h-4 mr-2" />
            New Booking
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="border-gold-200/50">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
            <Input
              placeholder="Search by booking ID or room name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {Object.entries(STATUS_MAP).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg text-sm font-heading transition-all ${
                  filter === key
                    ? "bg-crimson-700 text-marble-50"
                    : "bg-marble-100 text-marble-600 hover:bg-marble-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <div className="space-y-4">
        {loading ? (
          <Card className="border-gold-200/50">
            <CardContent className="p-12 text-center">
              <div className="inline-block w-10 h-10 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-3" />
              <p className="text-marble-500 font-body">Loading your bookings...</p>
            </CardContent>
          </Card>
        ) : filtered.length > 0 ? (
          filtered.map((booking) => (
            <Card key={booking.id} className="border-gold-200/50 hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {(booking.rooms?.thumbnail || booking.rooms?.images?.[0]) && (
                <div className="sm:w-40 h-40 sm:h-auto relative">
                  <Image
                    src={booking.rooms?.thumbnail || booking.rooms?.images?.[0]}
                    alt={booking.rooms?.name || "Room"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 160px"
                  />
                </div>
                )}
                <CardContent className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-lg text-midnight-900">{booking.rooms?.name?.replace(/\s+#\d+$/, "") || "Room"}</h3>
                      {booking.rooms?.name?.match(/#\d+$/)?.[0] && (
                        <p className="text-xs text-marble-500">Assigned room {booking.rooms.name.match(/#\d+$/)[0]}</p>
                      )}
                      <p className="text-xs text-marble-500 font-body">Ref: {booking.booking_ref || booking.id}</p>
                    </div>
                    <Badge variant={booking.status === "checked-out" ? "available" : booking.status === "confirmed" ? "confirmed" : booking.status === "cancelled" ? "cancelled" : "pending"}>
                      {booking.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Check-in</p>
                      <p className="font-heading text-sm text-midnight-800">
                        {new Date(booking.check_in).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Check-out</p>
                      <p className="font-heading text-sm text-midnight-800">
                        {new Date(booking.check_out).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Guests</p>
                      <p className="font-heading text-sm text-midnight-800">{booking.guests}</p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Total</p>
                      <p className="font-display text-crimson-700">₹{(booking.total_amount || 0).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link href={`/dashboard/bookings/${booking.id}`}>
                      <Button variant="outline" size="sm">
                        View Details <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                    {booking.status === "confirmed" && (
                      <Button variant="outline" size="sm" onClick={async () => {
                        if (!confirm("Cancel this booking?")) return;
                        try {
                          await fetch(`/api/bookings/${booking.id}`, { method: "DELETE" });
                          setBookings(prev => prev.map(b => b.id === booking.id ? { ...b, status: "cancelled" } : b));
                        } catch (err) { console.error(err); }
                      }}>
                        Cancel Booking
                      </Button>
                    )}
                  </div>
                </CardContent>
              </div>
            </Card>
          ))
        ) : (
          <Card className="border-gold-200/50">
            <CardContent className="p-12 text-center">
              <CalendarDays className="w-12 h-12 text-marble-400 mx-auto mb-3" />
              <p className="text-marble-500 font-body text-lg mb-1">No bookings found</p>
              <p className="text-marble-400 font-body text-sm mb-4">
                {search ? "Try a different search term" : "You haven't made any bookings yet"}
              </p>
              <Link href="/rooms">
                <Button variant="gold">Explore Rooms</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
