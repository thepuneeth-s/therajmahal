import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase as publicSupabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (!value || !datePattern.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

// GET /api/rooms - List all rooms with optional filters
export async function GET(request) {
  try {
    if (!isSupabaseConfigured) {
      return NextResponse.json({ error: "Public room data is not configured" }, { status: 503 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    const showAll = searchParams.get("all") === "true"; // admin view
    if (showAll) {
      const { response } = await authorizeRequest(request, { admin: true });
      if (response) return response;
    }

    if ((checkIn || checkOut) && (!isValidDate(checkIn) || !isValidDate(checkOut) || checkOut <= checkIn)) {
      return NextResponse.json({ error: "Valid checkIn and checkOut dates are required" }, { status: 400 });
    }

    const roomClient = showAll ? supabaseAdmin : publicSupabase;
    let query = roomClient.from("rooms").select("*");
    if (!showAll) query = query.eq("status", "available");

    if (type) query = query.eq("type", type);
    if (minPrice && (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) {
      return NextResponse.json({ error: "minPrice must be a non-negative number" }, { status: 400 });
    }
    if (maxPrice && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) {
      return NextResponse.json({ error: "maxPrice must be a non-negative number" }, { status: 400 });
    }
    if (minPrice) query = query.gte("base_price", Number(minPrice));
    if (maxPrice) query = query.lte("base_price", Number(maxPrice));

    const { data, error } = await query.order("sort_order", { ascending: true });

    if (error) throw error;

    // If date filters provided, exclude rooms with conflicting bookings
    if (checkIn && checkOut && data) {
      const { data: conflicting, error: conflictError } = await supabaseAdmin
        .from("bookings")
        .select("room_id, status, created_at")
        .in("status", ["pending", "confirmed", "checked-in"])
        .lt("check_in", checkOut)
        .gt("check_out", checkIn);
      if (conflictError) throw conflictError;

      const pendingExpiry = Date.now() - 30 * 60 * 1000;
      const conflictIds = new Set((conflicting || [])
        .filter((booking) => booking.status !== "pending" || new Date(booking.created_at).getTime() >= pendingExpiry)
        .map((booking) => booking.room_id));
      const available = data.filter((r) => !conflictIds.has(r.id));
      return NextResponse.json(available);
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Room listing failed:", error.message);
    return NextResponse.json({ error: "Unable to load rooms" }, { status: 500 });
  }
}
