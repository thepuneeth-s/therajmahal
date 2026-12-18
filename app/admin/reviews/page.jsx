"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, Search, Trash2, Reply, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

const RATING_COLORS = {
  5: "text-green-600 bg-green-50",
  4: "text-blue-600 bg-blue-50",
  3: "text-yellow-600 bg-yellow-50",
  2: "text-orange-600 bg-orange-50",
  1: "text-red-600 bg-red-50",
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch("/api/reviews?status=all&limit=100");
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await fetch(`/api/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchReviews();
    } catch (err) {
      console.error("Failed to update review:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    try {
      await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      fetchReviews();
    } catch (err) {
      console.error("Failed to delete review:", err);
    }
  };

  const filtered = reviews.filter((r) => {
    const guestName = r.profiles?.full_name || "";
    const reviewText = r.comment || r.text || "";
    const matchesSearch = guestName.toLowerCase().includes(search.toLowerCase()) || reviewText.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1)
    : "0.0";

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
          <h1 className="font-display text-2xl text-midnight-900">Reviews Management</h1>
          <p className="text-marble-500 text-sm font-body">{reviews.length} total reviews • {avgRating} avg rating</p>
        </div>
      </div>

      {/* Rating Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = reviews.filter((r) => r.rating === rating).length;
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
          <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
            {["all", "approved", "pending", "rejected"].map((s) => (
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
        {filtered.map((review) => {
          const guestName = review.profiles?.full_name || "Anonymous";
          const roomName = review.rooms?.name || "—";
          const reviewText = review.comment || review.text || "";
          const reviewDate = review.created_at
            ? new Date(review.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
            : "—";

          return (
            <Card key={review.id} className={`border-gold-200/50 ${review.status === "rejected" ? "border-red-300 bg-red-50/30" : ""}`}>
              <CardContent className="p-4 sm:p-5">
                <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-crimson-700 to-crimson-900 rounded-full flex items-center justify-center text-marble-50 text-xs font-display">
                      {guestName.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm text-midnight-900">{guestName}</p>
                      <p className="break-words text-xs text-marble-500 font-body">{roomName} • {reviewDate}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-heading flex items-center gap-1 ${RATING_COLORS[review.rating] || "bg-gray-50 text-gray-600"}`}>
                      <Star className="w-3 h-3 fill-current" /> {review.rating}.0
                    </span>
                    <Badge variant={review.status === "approved" ? "available" : review.status === "pending" ? "pending" : "cancelled"}>
                      {review.status}
                    </Badge>
                  </div>
                </div>
                {review.title && <p className="text-sm font-heading text-midnight-800 mb-1">{review.title}</p>}
                <p className="text-sm text-midnight-700 font-body leading-relaxed mb-4">{reviewText}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {review.status === "pending" && (
                    <>
                      <Button variant="default" size="sm" onClick={() => handleStatusUpdate(review.id, "approved")}>
                        <CheckCircle className="w-3 h-3 mr-1" /> Approve
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleStatusUpdate(review.id, "rejected")}>
                        <XCircle className="w-3 h-3 mr-1" /> Reject
                      </Button>
                    </>
                  )}
                  {review.status === "rejected" && (
                    <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(review.id)}>
                      <Trash2 className="w-3 h-3 mr-1" /> Remove
                    </Button>
                  )}
                  {review.status === "approved" && (
                    <Button variant="outline" size="sm" onClick={() => handleStatusUpdate(review.id, "pending")}>
                      Unpublish
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-marble-500 font-body">No reviews found</div>
        )}
      </div>
    </div>
  );
}
