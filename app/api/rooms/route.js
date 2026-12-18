import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase as publicSupabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const roomFields = [
  "name", "slug", "type", "description", "short_description", "base_price",
  "weekend_price", "capacity", "size_sqft", "bed_type", "floor", "view",
  "status", "amenities", "features", "images", "thumbnail", "is_featured",
  "sort_order",
];

function isValidDate(value) {
  if (!value || !datePattern.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isValidRoom(body) {
  return body && typeof body === "object"
    && typeof body.name === "string" && body.name.trim().length > 0 && body.name.length <= 160
    && typeof body.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)
    && typeof body.type === "string" && body.type.trim().length > 0 && body.type.length <= 80
    && Number.isFinite(Number(body.base_price)) && Number(body.base_price) >= 0
    && (body.weekend_price == null || (Number.isFinite(Number(body.weekend_price)) && Number(body.weekend_price) >= 0))
    && Number.isInteger(Number(body.capacity)) && Number(body.capacity) > 0
    && (body.size_sqft == null || (Number.isInteger(Number(body.size_sqft)) && Number(body.size_sqft) > 0))
    && (body.floor == null || (Number.isInteger(Number(body.floor)) && Number(body.floor) >= 0))
    && ["available", "occupied", "maintenance", "reserved"].includes(body.status || "available")
    && ["amenities", "features", "images"].every((key) => body[key] == null || (
      Array.isArray(body[key]) && body[key].length <= 50
      && body[key].every((item) => typeof item === "string" && item.length <= 2000)
    ));
}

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
    const showAll = searchParams.get("all") === "true";

    if (showAll) {
      const { response } = await authorizeRequest(request, { admin: true });
      if (response) return response;
    }

    if ((checkIn || checkOut) && (!isValidDate(checkIn) || !isValidDate(checkOut) || checkOut <= checkIn)) {
      return NextResponse.json({ error: "Valid checkIn and checkOut dates are required" }, { status: 400 });
    }
    if (minPrice && (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) {
      return NextResponse.json({ error: "minPrice must be a non-negative number" }, { status: 400 });
    }
    if (maxPrice && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) {
      return NextResponse.json({ error: "maxPrice must be a non-negative number" }, { status: 400 });
    }

    const roomClient = showAll ? supabaseAdmin : publicSupabase;
    let query = roomClient.from("rooms").select("*");
    if (!showAll) query = query.eq("is_active", true).eq("status", "available");
    if (type) query = query.eq("type", type);
    if (minPrice) query = query.gte("base_price", Number(minPrice));
    if (maxPrice) query = query.lte("base_price", Number(maxPrice));

    const { data, error } = await query.order("sort_order", { ascending: true });
    if (error) throw error;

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
      return NextResponse.json(data.filter((room) => !conflictIds.has(room.id)));
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Room listing failed:", error.message);
    return NextResponse.json({ error: "Unable to load rooms" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;

    const body = await request.json();
    const count = body?.count ?? 1;
    if (!Number.isInteger(count) || count < 1 || count > 100 || !isValidRoom(body)) {
      return NextResponse.json({ error: "Provide valid room details and a quantity from 1 to 100" }, { status: 400 });
    }

    const { data: existing, error: existingError } = await supabaseAdmin
      .from("rooms")
      .select("slug")
      .like("slug", `${body.slug}-%`);
    if (existingError) throw existingError;

    const usedNumbers = new Set((existing || []).map((room) => {
      const match = room.slug.match(new RegExp(`^${body.slug}-(\\d+)$`));
      return match ? Number(match[1]) : null;
    }).filter(Number.isInteger));

    const records = [];
    let nextNumber = 1;
    while (records.length < count) {
      if (!usedNumbers.has(nextNumber)) {
        const suffix = String(nextNumber).padStart(3, "0");
        records.push({
          ...Object.fromEntries(roomFields.map((field) => [field, body[field]]).filter(([, value]) => value !== undefined)),
          id: randomUUID(),
          name: `${body.name.trim()} #${suffix}`,
          slug: `${body.slug}-${suffix}`,
          status: body.status || "available",
          amenities: body.amenities || [],
          features: body.features || [],
          images: body.images || [],
          thumbnail: body.thumbnail || body.images?.[0] || null,
          is_featured: Boolean(body.is_featured),
          is_active: true,
          sort_order: (body.sort_order || 0) + nextNumber,
        });
      }
      nextNumber += 1;
    }

    const { data, error } = await supabaseAdmin.from("rooms").insert(records).select();
    if (error) throw error;
    return NextResponse.json({ rooms: data, created: data.length }, { status: 201 });
  } catch (error) {
    console.error("Room creation failed:", error.message);
    return NextResponse.json({ error: "Unable to create room inventory" }, { status: 500 });
  }
}
