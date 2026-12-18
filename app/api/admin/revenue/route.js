import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/admin/revenue - Detailed revenue analytics
export async function GET(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "year";

    const now = new Date();
    let monthsBack = 12;
    if (period === "month") monthsBack = 1;
    else if (period === "quarter") monthsBack = 3;

    // Monthly revenue for the period
    const monthlyRevenue = [];
    for (let i = monthsBack - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const mStart = d.toISOString();
      const mEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString();
      const { data } = await supabaseAdmin
        .from("bookings")
        .select("total_amount, refund_amount, id")
        .gte("created_at", mStart)
        .lte("created_at", mEnd)
        .in("payment_status", ["paid", "partially_refunded"]);
      monthlyRevenue.push({
        month: d.toLocaleDateString("en-IN", { month: "short" }),
        revenue: (data || []).reduce((s, b) => s + Number(b.total_amount || 0) - Number(b.refund_amount || 0), 0),
        bookings: (data || []).length,
      });
    }

    // Revenue by room type
    const { data: allBookings } = await supabaseAdmin
      .from("bookings")
      .select("total_amount, refund_amount, room_id, rooms(name, type)")
      .in("payment_status", ["paid", "partially_refunded"]);

    const roomRevenueMap = {};
    (allBookings || []).forEach((b) => {
      const roomName = b.rooms?.name || "Unknown";
      if (!roomRevenueMap[roomName]) roomRevenueMap[roomName] = 0;
      roomRevenueMap[roomName] += Number(b.total_amount || 0) - Number(b.refund_amount || 0);
    });

    const totalAllRevenue = Object.values(roomRevenueMap).reduce((a, b) => a + b, 0);
    const colors = ["bg-crimson-600", "bg-gold-500", "bg-peacock-600", "bg-midnight-600", "bg-saffron-500", "bg-green-600", "bg-purple-600"];
    const revenueByRoom = Object.entries(roomRevenueMap)
      .map(([room, revenue], i) => ({
        room,
        revenue,
        pct: totalAllRevenue > 0 ? Math.round((revenue / totalAllRevenue) * 100) : 0,
        color: colors[i % colors.length],
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 7);

    // Recent transactions (recent bookings as payments)
    const { data: recentTxns } = await supabaseAdmin
      .from("bookings")
      .select("id, booking_ref, guest_name, total_amount, refund_amount, status, payment_status, created_at")
      .order("created_at", { ascending: false })
      .limit(10);

    const recentTransactions = (recentTxns || []).map((b) => ({
      id: b.booking_ref || b.id,
      guest: b.guest_name || "Unknown",
      amount: Number(b.total_amount || 0) - Number(b.refund_amount || 0),
      type: b.payment_status === "refunded"
        ? "refund"
        : b.payment_status === "partially_refunded"
          ? "partial refund"
          : b.payment_status,
      date: new Date(b.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      method: "Online",
    }));

    const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);
    const avgRevenue = monthlyRevenue.length > 0 ? totalRevenue / monthlyRevenue.length : 0;
    const totalBookingsCount = monthlyRevenue.reduce((s, m) => s + m.bookings, 0);
    const avgBookingValue = totalBookingsCount > 0 ? Math.round(totalRevenue / totalBookingsCount) : 0;

    return NextResponse.json({
      monthlyRevenue,
      revenueByRoom,
      recentTransactions,
      totalRevenue,
      avgRevenue,
      totalBookings: totalBookingsCount,
      avgBookingValue,
    });
  } catch (error) {
    console.error("Admin revenue report failed:", error.message);
    return NextResponse.json({ error: "Unable to load revenue report" }, { status: 500 });
  }
}
