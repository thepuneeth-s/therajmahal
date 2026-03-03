import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/rooms - List all rooms with optional filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const available = searchParams.get("available");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    let query = supabase.from("rooms").select("*");

    if (type) query = query.eq("type", type);
    if (minPrice) query = query.gte("base_price", parseInt(minPrice));
    if (maxPrice) query = query.lte("base_price", parseInt(maxPrice));
    if (available === "true") query = query.eq("status", "available");

    const { data, error } = await query.order("base_price", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ rooms: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
