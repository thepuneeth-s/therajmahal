"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  Edit,
  Eye,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRealtime } from "@/hooks/useRealtime";

const STATUS_COLORS = {
  available: "bg-green-100 text-green-700",
  occupied: "bg-blue-100 text-blue-700",
  maintenance: "bg-orange-100 text-orange-700",
  reserved: "bg-purple-100 text-purple-700",
};

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/rooms?all=true");
      const data = await res.json();
      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch rooms:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRooms(); }, [fetchRooms]);

  // Auto-refresh on room changes
  useRealtime("rooms", {
    onUpdate: () => fetchRooms(),
    onInsert: () => fetchRooms(),
  });

  const handleStatusChange = async (roomId, newStatus) => {
    try {
      await fetch(`/api/rooms/${roomId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchRooms();
    } catch (err) {
      console.error("Failed to update room:", err);
    }
  };

  const filtered = rooms.filter((r) => {
    const matchesSearch = (r.name || "").toLowerCase().includes(search.toLowerCase()) || (r.slug || "").includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    maintenance: rooms.filter((r) => r.status === "maintenance").length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-crimson-700" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Rooms Management</h1>
          <p className="text-marble-500 text-sm font-body">{stats.total} rooms • {stats.available} available • {stats.occupied} occupied • {stats.maintenance} maintenance</p>
        </div>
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
            <Input placeholder="Search room name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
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
              <Image
                src={room.thumbnail || (room.images && room.images[0]) || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400"}
                alt={room.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-1 rounded-full text-xs font-heading ${STATUS_COLORS[room.status] || "bg-gray-100 text-gray-700"}`}>
                  {room.status}
                </span>
              </div>
              {room.floor && (
                <div className="absolute top-2 right-2 bg-midnight-900/80 text-marble-50 px-2 py-1 rounded text-xs font-heading">
                  Floor {room.floor}
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-heading text-sm text-midnight-900 mb-1">{room.name}</h3>
              <p className="text-xs text-marble-500 font-body mb-2">
                {room.bed_type || room.type} • ₹{(room.base_price || 0).toLocaleString("en-IN")}/night
              </p>
              {room.size_sqft && (
                <p className="text-xs text-marble-400 font-body mb-2">{room.size_sqft} sq ft • {room.capacity || 2} guests</p>
              )}
              <div className="flex gap-1 mt-2">
                <a href={`/rooms/${room.slug || room.id}`} className="flex-1 p-1.5 rounded bg-marble-100 hover:bg-marble-200 text-marble-600 transition-colors flex items-center justify-center text-xs font-heading gap-1">
                  <Eye className="w-3 h-3" /> View
                </a>
                <select
                  value={room.status}
                  onChange={(e) => handleStatusChange(room.id, e.target.value)}
                  className="flex-1 p-1.5 rounded bg-marble-100 text-marble-600 text-xs font-heading border-0 cursor-pointer"
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-marble-500 font-body">No rooms found</div>
        )}
      </div>
    </div>
  );
}
