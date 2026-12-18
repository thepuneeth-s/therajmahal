"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Download,
  Eye,
  Mail,
  Crown,
  Star,
  Users,
  Loader2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const TIER_COLORS = {
  Bronze: "bg-amber-100 text-amber-700",
  Silver: "bg-gray-100 text-gray-700",
  Gold: "bg-gold-100 text-gold-700",
  Platinum: "bg-purple-100 text-purple-700",
};

export default function AdminGuestsPage() {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("all");

  useEffect(() => {
    async function fetchGuests() {
      try {
        const res = await fetch("/api/admin/guests");
        const data = await res.json();
        setGuests(data.guests || []);
      } catch (err) {
        console.error("Failed to fetch guests:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchGuests();
  }, []);

  const filtered = guests.filter((g) => {
    const matchesSearch =
      (g.full_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (g.email || "").toLowerCase().includes(search.toLowerCase());
    const matchesTier = tierFilter === "all" || g.loyalty_tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  const avgStays = guests.length > 0
    ? (guests.reduce((a, g) => a + (g.total_stays || 0), 0) / guests.length).toFixed(1)
    : "0";

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-crimson-700" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Guest Management</h1>
          <p className="text-marble-500 text-sm font-body">{guests.length} registered guests</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-1" /> Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[
          { label: "Total Guests", value: guests.length, icon: Users },
          { label: "Platinum", value: guests.filter((g) => g.loyalty_tier === "Platinum").length, icon: Crown },
          { label: "Gold", value: guests.filter((g) => g.loyalty_tier === "Gold").length, icon: Star },
          { label: "Avg. Stays", value: avgStays, icon: Star },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} className="border-gold-200/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-marble-100 rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-midnight-600" />
              </div>
              <div>
                <p className="text-xl font-display text-midnight-900">{value}</p>
                <p className="text-xs text-marble-500 font-body">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-gold-200/50">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
            <Input placeholder="Search name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
            {["all", "Platinum", "Gold", "Silver", "Bronze"].map((t) => (
              <button
                key={t}
                onClick={() => setTierFilter(t)}
                className={`px-3 py-2 rounded-lg text-xs font-heading transition-all ${
                  tierFilter === t ? "bg-crimson-700 text-marble-50" : "bg-marble-100 text-marble-600 hover:bg-marble-200"
                }`}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-gold-200/50">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-marble-200 bg-marble-50">
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Guest</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Contact</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Tier</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Stays</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Total Spent</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Points</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-marble-100">
              {filtered.map((guest) => (
                <tr key={guest.id} className="hover:bg-marble-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-crimson-700 to-crimson-900 rounded-full flex items-center justify-center text-marble-50 text-xs font-display">
                        {(guest.full_name || "?").split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-heading text-sm text-midnight-900">{guest.full_name || "—"}</p>
                        <p className="text-xs text-marble-500 font-body">
                          Since {guest.created_at ? new Date(guest.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "—"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs text-marble-600 font-body">{guest.email || "—"}</p>
                    <p className="text-xs text-marble-500 font-body">{guest.phone || "—"}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-heading ${TIER_COLORS[guest.loyalty_tier] || "bg-gray-100 text-gray-700"}`}>
                      {guest.loyalty_tier || "Bronze"}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-heading text-midnight-800">{guest.total_stays || 0}</td>
                  <td className="p-4 text-right text-sm font-display text-midnight-900">₹{(guest.total_spent || 0).toLocaleString("en-IN")}</td>
                  <td className="p-4 text-sm font-body text-marble-600">{(guest.loyalty_points || 0).toLocaleString("en-IN")}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <a href={`mailto:${guest.email}`} className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700">
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-marble-500 font-body">No guests found</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
