"use client";

import { useState } from "react";
import { Star, Search, Eye, Trash2, Reply, CheckCircle, XCircle, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

const REVIEWS = [
  { id: 1, guest: "Priya Sharma", room: "Maharaja Suite", rating: 5, date: "Dec 25, 2024", status: "published", text: "An absolutely magical experience. The Maharaja Suite exceeded all our expectations. The staff was incredibly attentive and the palace ambiance is truly one of a kind. Will definitely return!" },
  { id: 2, guest: "Rahul Verma", room: "Royal Heritage Room", rating: 4, date: "Dec 22, 2024", status: "published", text: "Beautiful room with authentic heritage feel. The courtyard dining was memorable. Only suggestion: the WiFi could be faster. Otherwise, a wonderful stay." },
  { id: 3, guest: "Sarah Johnson", room: "Diwan-i-Khas Suite", rating: 5, date: "Dec 20, 2024", status: "pending", text: "I've stayed at luxury hotels worldwide and The Rajmahal Grand is truly in a league of its own. The attention to detail, the history, and the warmth of the staff are unmatched." },
  { id: 4, guest: "Amit Patel", room: "Zenana Garden Room", rating: 3, date: "Dec 18, 2024", status: "published", text: "Nice room but the garden view was partially obstructed by construction. The spa was excellent though and the breakfast spread was impressive." },
  { id: 5, guest: "Elena Romano", room: "Palace Courtyard Suite", rating: 5, date: "Dec 15, 2024", status: "published", text: "Perfetto! Every moment was like living in a fairy tale. The royal treatment from check-in to check-out was simply magnificent. Bravo!" },
  { id: 6, guest: "James Wilson", room: "Maharaja Suite", rating: 4, date: "Dec 12, 2024", status: "pending", text: "Outstanding property with rich history. The food was incredible - especially the tasting menu at Durbar. Room was spacious and beautifully decorated." },
  { id: 7, guest: "Ananya Das", room: "Royal Heritage Room", rating: 2, date: "Dec 10, 2024", status: "flagged", text: "Disappointed with the maintenance of the room. AC was not working properly and we had to call twice for towels. Expected better for the price." },
];

const RATING_COLORS = {
  5: "text-green-600 bg-green-50",
  4: "text-blue-600 bg-blue-50",
  3: "text-yellow-600 bg-yellow-50",
  2: "text-orange-600 bg-orange-50",
  1: "text-red-600 bg-red-50",
};

export default function AdminReviewsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = REVIEWS.filter((r) => {
    const matchesSearch = r.guest.toLowerCase().includes(search.toLowerCase()) || r.text.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const avgRating = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Reviews Management</h1>
          <p className="text-marble-500 text-sm font-body">{REVIEWS.length} total reviews • {avgRating} avg rating</p>
        </div>
      </div>

      {/* Rating Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = REVIEWS.filter((r) => r.rating === rating).length;
          return (
            <Card key={rating} className="border-gold-200/50">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-2xl font-display text-midnight-900">{count}</p>
                <p className="text-xs text-marble-500 font-body">reviews</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="border-gold-200/50">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
            <Input placeholder="Search reviews..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2">
            {["all", "published", "pending", "flagged"].map((s) => (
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

      {/* Reviews List */}
      <div className="space-y-4">
        {filtered.map((review) => (
          <Card key={review.id} className={`border-gold-200/50 ${review.status === "flagged" ? "border-red-300 bg-red-50/30" : ""}`}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-crimson-700 to-crimson-900 rounded-full flex items-center justify-center text-marble-50 text-xs font-display">
                    {review.guest.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-heading text-sm text-midnight-900">{review.guest}</p>
                    <p className="text-xs text-marble-500 font-body">{review.room} • {review.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-heading flex items-center gap-1 ${RATING_COLORS[review.rating]}`}>
                    <Star className="w-3 h-3 fill-current" /> {review.rating}.0
                  </span>
                  <Badge variant={review.status === "published" ? "available" : review.status === "pending" ? "pending" : "cancelled"}>
                    {review.status}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-midnight-700 font-body leading-relaxed mb-4">{review.text}</p>
              <div className="flex items-center gap-2">
                {review.status === "pending" && (
                  <>
                    <Button variant="default" size="sm">
                      <CheckCircle className="w-3 h-3 mr-1" /> Approve
                    </Button>
                    <Button variant="destructive" size="sm">
                      <XCircle className="w-3 h-3 mr-1" /> Reject
                    </Button>
                  </>
                )}
                <Button variant="outline" size="sm">
                  <Reply className="w-3 h-3 mr-1" /> Reply
                </Button>
                {review.status === "flagged" && (
                  <Button variant="ghost" size="sm" className="text-red-600">
                    <Trash2 className="w-3 h-3 mr-1" /> Remove
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
