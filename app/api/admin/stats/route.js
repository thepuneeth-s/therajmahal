import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/admin/stats
export async function GET(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();

    // Parallel queries
    const [
      { count: totalBookings },
      { data: monthBookings },
      { count: totalGuests },
      { data: roomStats },
      { data: recentBookings },
      { data: reviews },
    ] = await Promise.all([
      supabaseAdmin.from("bookings").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("bookings").select("total_amount, refund_amount, status, created_at").gte("created_at", startOfMonth).lte("created_at", endOfMonth).in("payment_status", ["paid", "partially_refunded"]),
      supabaseAdmin.from("profiles").select("*", { count: "exact", head: true }).eq("role", "guest"),
      supabaseAdmin.from("rooms").select("id, name, slug, type, status, base_price"),
      supabaseAdmin.from("bookings").select("*, rooms(name, slug, type)").order("created_at", { ascending: false }).limit(10),
      supabaseAdmin.from("reviews").select("rating").eq("status", "approved"),
    ]);

    const monthlyRevenue = (monthBookings || []).reduce(
      (sum, b) => sum + Number(b.total_amount || 0) - Number(b.refund_amount || 0),
      0
    );
    const monthlyBookingCount = (monthBookings || []).length;

    const totalRooms = (roomStats || []).length;
    const occupiedRooms = (roomStats || []).filter((r) => r.status === "occupied").length;
    const availableRooms = (roomStats || []).filter((r) => r.status === "available").length;
    const maintenanceRooms = (roomStats || []).filter((r) => r.status === "maintenance").length;
    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    const avgRating = reviews && reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";

    // Monthly revenue chart (last 6 months)
    const monthlyChart = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const mStart = d.toISOString();
      const mEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString();
      const { data: mData } = await supabaseAdmin
        .from("bookings")
        .select("total_amount, refund_amount")
        .gte("created_at", mStart)
        .lte("created_at", mEnd)
        .in("payment_status", ["paid", "partially_refunded"]);
      monthlyChart.push({
        month: d.toLocaleDateString("en-IN", { month: "short" }),
        revenue: (mData || []).reduce((s, b) => s + Number(b.total_amount || 0) - Number(b.refund_amount || 0), 0),
        bookings: (mData || []).length,
      });
    }

    return NextResponse.json({
      totalBookings,
      monthlyBookings: monthlyBookingCount,
      monthlyRevenue,
      totalGuests,
      occupancyRate,
      totalRooms,
      occupiedRooms,
      availableRooms,
      maintenanceRooms,
      avgRating,
      recentBookings: recentBookings || [],
      roomStats: roomStats || [],
      monthlyChart,
    });
  } catch (error) {
    console.error("Admin stats failed:", error.message);
    return NextResponse.json({ error: "Unable to load statistics" }, { status: 500 });
  }
}
