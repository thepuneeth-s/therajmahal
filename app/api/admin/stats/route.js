import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";

// GET /api/admin/stats
export async function GET() {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();

    // Parallel queries
    const [
      { count: totalBookings },
      { count: monthlyBookings },
      { data: revenueData },
      { count: totalGuests },
      { data: roomStats },
      { data: recentBookings },
    ] = await Promise.all([
      supabaseAdmin.from("bookings").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("bookings").select("*", { count: "exact", head: true }).gte("created_at", startOfMonth).lte("created_at", endOfMonth),
      supabaseAdmin.from("bookings").select("total_amount").eq("payment_status", "paid").gte("created_at", startOfMonth).lte("created_at", endOfMonth),
      supabaseAdmin.from("profiles").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("rooms").select("status"),
      supabaseAdmin.from("bookings").select("*, rooms(name, type)").order("created_at", { ascending: false }).limit(5),
    ]);

    const monthlyRevenue = revenueData?.reduce((sum, b) => sum + (b.total_amount || 0), 0) || 0;

    const totalRooms = roomStats?.length || 0;
    const occupiedRooms = roomStats?.filter((r) => r.status === "occupied").length || 0;
    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    return NextResponse.json({
      totalBookings,
      monthlyBookings,
      monthlyRevenue,
      totalGuests,
      occupancyRate,
      totalRooms,
      occupiedRooms,
      recentBookings,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
