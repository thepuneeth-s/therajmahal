"use client";

import { useState } from "react";
import {
  Search,
  Download,
  Eye,
  Mail,
  Phone,
  Crown,
  Star,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

const GUESTS = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  name: ["Priya Sharma", "Rahul Verma", "Sarah Johnson", "Amit Patel", "Elena Romano", "Vikash Gupta", "Ananya Das", "James Wilson", "Neha Kapoor", "Carlos Mendez", "Meera Reddy", "David Kim", "Riya Singh", "Alex Thompson", "Deepika Nair"][i],
  email: `${["priya", "rahul", "sarah", "amit", "elena", "vikash", "ananya", "james", "neha", "carlos", "meera", "david", "riya", "alex", "deepika"][i]}@email.com`,
  phone: `+91 ${9876500000 + i * 111}`,
  totalStays: [12, 5, 3, 8, 2, 15, 1, 7, 4, 6, 9, 3, 11, 2, 8][i],
  totalSpent: [425000, 178500, 174500, 159200, 62700, 535000, 19900, 267800, 143200, 215600, 385000, 107100, 412000, 89700, 298400][i],
  loyaltyTier: ["Gold", "Silver", "Bronze", "Silver", "Bronze", "Platinum", "Bronze", "Gold", "Silver", "Silver", "Gold", "Bronze", "Gold", "Bronze", "Silver"][i],
  lastVisit: ["Dec 2024", "Nov 2024", "Dec 2024", "Oct 2024", "Sep 2024", "Dec 2024", "Aug 2024", "Nov 2024", "Oct 2024", "Nov 2024", "Dec 2024", "Sep 2024", "Dec 2024", "Jul 2024", "Nov 2024"][i],
  joinedDate: ["Jan 2023", "Mar 2023", "Jun 2024", "Feb 2023", "Aug 2024", "Nov 2022", "Jul 2024", "Apr 2023", "May 2023", "Jan 2024", "Sep 2022", "Jun 2024", "Dec 2022", "Aug 2024", "Mar 2023"][i],
}));

const TIER_COLORS = {
  Bronze: "bg-amber-100 text-amber-700",
  Silver: "bg-gray-100 text-gray-700",
  Gold: "bg-gold-100 text-gold-700",
  Platinum: "bg-purple-100 text-purple-700",
};

export default function AdminGuestsPage() {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("all");

  const filtered = GUESTS.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase());
    const matchesTier = tierFilter === "all" || g.loyaltyTier === tierFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Guest Management</h1>
          <p className="text-marble-500 text-sm font-body">{GUESTS.length} registered guests</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-1" /> Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Guests", value: GUESTS.length, icon: Users },
          { label: "Platinum", value: GUESTS.filter((g) => g.loyaltyTier === "Platinum").length, icon: Crown },
          { label: "Gold", value: GUESTS.filter((g) => g.loyaltyTier === "Gold").length, icon: Star },
          { label: "Avg. Stays", value: (GUESTS.reduce((a, g) => a + g.totalStays, 0) / GUESTS.length).toFixed(1), icon: Star },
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
          <div className="flex gap-2">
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
          <table className="w-full">
            <thead>
              <tr className="border-b border-marble-200 bg-marble-50">
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Guest</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Contact</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Tier</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Stays</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Total Spent</th>
                <th className="text-left text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Last Visit</th>
                <th className="text-right text-xs font-heading text-marble-500 uppercase tracking-wider p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-marble-100">
              {filtered.map((guest) => (
                <tr key={guest.id} className="hover:bg-marble-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-crimson-700 to-crimson-900 rounded-full flex items-center justify-center text-marble-50 text-xs font-display">
                        {guest.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-heading text-sm text-midnight-900">{guest.name}</p>
                        <p className="text-xs text-marble-500 font-body">Since {guest.joinedDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs text-marble-600 font-body">{guest.email}</p>
                    <p className="text-xs text-marble-500 font-body">{guest.phone}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-heading ${TIER_COLORS[guest.loyaltyTier]}`}>
                      {guest.loyaltyTier}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-heading text-midnight-800">{guest.totalStays}</td>
                  <td className="p-4 text-right text-sm font-display text-midnight-900">₹{guest.totalSpent.toLocaleString()}</td>
                  <td className="p-4 text-sm font-body text-marble-600">{guest.lastVisit}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-marble-100 text-marble-500 hover:text-midnight-700">
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
