import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// GET /api/admin/revenue - Detailed revenue analytics
export async function GET(request) {
  try {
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
        .select("total_amount, id")
        .gte("created_at", mStart)
        .lte("created_at", mEnd)
        .neq("status", "cancelled");
      monthlyRevenue.push({
        month: d.toLocaleDateString("en-IN", { month: "short" }),
        revenue: (data || []).reduce((s, b) => s + (b.total_amount || 0), 0),
        bookings: (data || []).length,
      });
    }

    // Revenue by room type
    const { data: allBookings } = await supabaseAdmin
      .from("bookings")
      .select("total_amount, room_id, rooms(name, type)")
      .neq("status", "cancelled");

    const roomRevenueMap = {};
    (allBookings || []).forEach((b) => {
      const roomName = b.rooms?.name || "Unknown";
      if (!roomRevenueMap[roomName]) roomRevenueMap[roomName] = 0;
      roomRevenueMap[roomName] += b.total_amount || 0;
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
      .select("id, booking_ref, guest_name, total_amount, status, payment_status, created_at")
      .order("created_at", { ascending: false })
      .limit(10);

    const recentTransactions = (recentTxns || []).map((b) => ({
      id: b.booking_ref || b.id,
      guest: b.guest_name || "Unknown",
      amount: b.total_amount || 0,
      type: b.status === "cancelled" ? "refund" : "payment",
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
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
