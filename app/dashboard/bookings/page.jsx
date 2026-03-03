"use client";

import { useState } from "react";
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

const MOCK_BOOKINGS = [
  {
    id: "BK-2024-001",
    room: "Maharaja Suite",
    checkIn: "2024-12-28",
    checkOut: "2024-12-31",
    status: "confirmed",
    guests: 2,
    total: 89700,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
  },
  {
    id: "BK-2024-002",
    room: "Royal Heritage Room",
    checkIn: "2024-11-15",
    checkOut: "2024-11-18",
    status: "completed",
    guests: 2,
    total: 35700,
    image: "https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=400",
  },
  {
    id: "BK-2024-003",
    room: "Palace Courtyard Suite",
    checkIn: "2024-10-01",
    checkOut: "2024-10-04",
    status: "completed",
    guests: 3,
    total: 62700,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400",
  },
  {
    id: "BK-2024-004",
    room: "Zenana Garden Room",
    checkIn: "2024-09-10",
    checkOut: "2024-09-12",
    status: "cancelled",
    guests: 1,
    total: 19900,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
  },
  {
    id: "BK-2024-005",
    room: "Diwan-i-Khas Grand Suite",
    checkIn: "2024-08-20",
    checkOut: "2024-08-25",
    status: "completed",
    guests: 2,
    total: 174500,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400",
  },
];

const STATUS_MAP = {
  all: "All Bookings",
  confirmed: "Confirmed",
  pending: "Pending",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function BookingsPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = MOCK_BOOKINGS.filter((b) => {
    const matchesFilter = filter === "all" || b.status === filter;
    const matchesSearch =
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.room.toLowerCase().includes(search.toLowerCase());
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
        {filtered.length > 0 ? (
          filtered.map((booking) => (
            <Card key={booking.id} className="border-gold-200/50 hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-40 h-40 sm:h-auto relative">
                  <img
                    src={booking.image}
                    alt={booking.room}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-lg text-midnight-900">{booking.room}</h3>
                      <p className="text-xs text-marble-500 font-body">Ref: {booking.id}</p>
                    </div>
                    <Badge variant={booking.status === "completed" ? "available" : booking.status === "confirmed" ? "confirmed" : booking.status === "cancelled" ? "cancelled" : "pending"}>
                      {booking.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Check-in</p>
                      <p className="font-heading text-sm text-midnight-800">
                        {new Date(booking.checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Check-out</p>
                      <p className="font-heading text-sm text-midnight-800">
                        {new Date(booking.checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Guests</p>
                      <p className="font-heading text-sm text-midnight-800">{booking.guests}</p>
                    </div>
                    <div>
                      <p className="text-xs text-marble-500 uppercase tracking-wider mb-1">Total</p>
                      <p className="font-display text-crimson-700">₹{booking.total.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link href={`/dashboard/bookings/${booking.id}`}>
                      <Button variant="outline" size="sm">
                        View Details <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                    {booking.status === "completed" && (
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-1" /> Invoice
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
