"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Bed,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

const ROOMS = [
  { id: 1, number: "101", name: "Maharaja Suite", type: "maharaja-suite", floor: 1, status: "occupied", price: 24900, guest: "Priya Sharma", checkOut: "Dec 31", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200" },
  { id: 2, number: "102", name: "Maharaja Suite", type: "maharaja-suite", floor: 1, status: "available", price: 24900, guest: null, checkOut: null, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200" },
  { id: 3, number: "201", name: "Royal Heritage Room", type: "royal-heritage", floor: 2, status: "occupied", price: 11900, guest: "Rahul Verma", checkOut: "Dec 29", image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=200" },
  { id: 4, number: "202", name: "Royal Heritage Room", type: "royal-heritage", floor: 2, status: "available", price: 11900, guest: null, checkOut: null, image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=200" },
  { id: 5, number: "203", name: "Royal Heritage Room", type: "royal-heritage", floor: 2, status: "maintenance", price: 11900, guest: null, checkOut: null, image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=200" },
  { id: 6, number: "301", name: "Palace Courtyard Suite", type: "palace-courtyard", floor: 3, status: "occupied", price: 18900, guest: "Sarah Johnson", checkOut: "Dec 30", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=200" },
  { id: 7, number: "302", name: "Palace Courtyard Suite", type: "palace-courtyard", floor: 3, status: "available", price: 18900, guest: null, checkOut: null, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=200" },
  { id: 8, number: "401", name: "Zenana Garden Room", type: "zenana-garden", floor: 4, status: "occupied", price: 8900, guest: "Amit Patel", checkOut: "Dec 28", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200" },
  { id: 9, number: "402", name: "Zenana Garden Room", type: "zenana-garden", floor: 4, status: "available", price: 8900, guest: null, checkOut: null, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200" },
  { id: 10, number: "501", name: "Diwan-i-Khas Grand Suite", type: "diwan-i-khas", floor: 5, status: "occupied", price: 34900, guest: "Elena Romano", checkOut: "Jan 2", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=200" },
];

const STATUS_COLORS = {
  available: "bg-green-100 text-green-700",
  occupied: "bg-blue-100 text-blue-700",
  maintenance: "bg-orange-100 text-orange-700",
};

export default function AdminRoomsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const filtered = ROOMS.filter((r) => {
    const matchesSearch = r.number.includes(search) || r.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: ROOMS.length,
    available: ROOMS.filter((r) => r.status === "available").length,
    occupied: ROOMS.filter((r) => r.status === "occupied").length,
    maintenance: ROOMS.filter((r) => r.status === "maintenance").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Rooms Management</h1>
          <p className="text-marble-500 text-sm font-body">{stats.total} rooms • {stats.available} available • {stats.occupied} occupied • {stats.maintenance} maintenance</p>
        </div>
        <Button variant="gold">
          <Plus className="w-4 h-4 mr-1" /> Add Room
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Rooms", value: stats.total, color: "bg-midnight-50 text-midnight-700" },
          { label: "Available", value: stats.available, color: "bg-green-50 text-green-700" },
          { label: "Occupied", value: stats.occupied, color: "bg-blue-50 text-blue-700" },
          { label: "Maintenance", value: stats.maintenance, color: "bg-orange-50 text-orange-700" },
        ].map((s) => (
          <Card key={s.label} className="border-gold-200/50">
            <CardContent className="p-4 text-center">
              <p className={`text-3xl font-display ${s.color.split(" ")[1]}`}>{s.value}</p>
              <p className="text-xs text-marble-500 font-body mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-gold-200/50">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
            <Input placeholder="Search room number or name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2">
            {["all", "available", "occupied", "maintenance"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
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

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((room) => (
          <Card key={room.id} className={`border-gold-200/50 overflow-hidden hover:shadow-lg transition-shadow ${room.status === "maintenance" ? "opacity-75" : ""}`}>
            <div className="h-32 relative">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-1 rounded-full text-xs font-heading ${STATUS_COLORS[room.status]}`}>
                  {room.status}
                </span>
              </div>
              <div className="absolute top-2 right-2 bg-midnight-900/80 text-marble-50 px-2 py-1 rounded text-xs font-heading">
                #{room.number}
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-heading text-sm text-midnight-900 mb-1">{room.name}</h3>
              <p className="text-xs text-marble-500 font-body mb-2">Floor {room.floor} • ₹{room.price.toLocaleString()}/night</p>
              {room.guest && (
                <div className="bg-marble-50 p-2 rounded-lg mb-3">
                  <p className="text-xs font-heading text-midnight-700">{room.guest}</p>
                  <p className="text-[10px] text-marble-500 font-body">Check-out: {room.checkOut}</p>
                </div>
              )}
              <div className="flex gap-1">
                <button className="flex-1 p-1.5 rounded bg-marble-100 hover:bg-marble-200 text-marble-600 transition-colors flex items-center justify-center text-xs font-heading gap-1">
                  <Eye className="w-3 h-3" /> View
                </button>
                <button className="flex-1 p-1.5 rounded bg-marble-100 hover:bg-marble-200 text-marble-600 transition-colors flex items-center justify-center text-xs font-heading gap-1">
                  <Edit className="w-3 h-3" /> Edit
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
