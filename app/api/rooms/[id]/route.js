import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase as publicSupabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { authorizeRequest } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/rooms/[id] - supports both UUID and slug
export async function GET(request, { params }) {
  try {
    if (!isSupabaseConfigured) {
      return NextResponse.json({ error: "Public room data is not configured" }, { status: 503 });
    }

    const { id } = await params;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    let query = publicSupabase.from("rooms").select("*");
    query = isUUID ? query.eq("id", id) : query.eq("slug", id);
    query = query.eq("is_active", true);

    const { data, error } = await query.single();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Room not found" }, { status: 404 });

    // Fetch approved reviews for the room
    const { data: reviews } = await publicSupabase
      .from("reviews")
      .select("*, profiles(full_name)")
      .eq("room_id", data.id)
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(10);

    return NextResponse.json({ ...data, reviews: reviews || [] });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH /api/rooms/[id]
export async function PATCH(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { id } = await params;
    const body = await request.json();
    const fields = ["name", "slug", "type", "description", "short_description", "base_price", "weekend_price", "capacity", "size_sqft", "bed_type", "floor", "view", "status", "amenities", "features", "images", "thumbnail", "is_featured", "sort_order", "is_active"];
    if (!body || Object.keys(body).length === 0 || Object.keys(body).some((field) => !fields.includes(field))) {
      return NextResponse.json({ error: "Room update contains unsupported fields" }, { status: 400 });
    }
    if (Object.hasOwn(body, "is_active") && typeof body.is_active !== "boolean") {
      return NextResponse.json({ error: "is_active must be a boolean" }, { status: 400 });
    }
    if (Object.hasOwn(body, "base_price") && (!Number.isFinite(Number(body.base_price)) || Number(body.base_price) < 0)) {
      return NextResponse.json({ error: "base_price must be a non-negative number" }, { status: 400 });
    }
    if (Object.hasOwn(body, "weekend_price") && body.weekend_price != null && (!Number.isFinite(Number(body.weekend_price)) || Number(body.weekend_price) < 0)) {
      return NextResponse.json({ error: "weekend_price must be a non-negative number" }, { status: 400 });
    }
    const stringFields = ["name", "slug", "type", "description", "short_description", "bed_type", "view", "thumbnail"];
    if (stringFields.some((field) => Object.hasOwn(body, field) && body[field] != null && typeof body[field] !== "string")) {
      return NextResponse.json({ error: "Room text fields must be strings" }, { status: 400 });
    }
    if (Object.hasOwn(body, "name") && (!body.name.trim() || body.name.length > 160)) {
      return NextResponse.json({ error: "Room name is required and must be 160 characters or fewer" }, { status: 400 });
    }
    if (Object.hasOwn(body, "slug") && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)) {
      return NextResponse.json({ error: "Room slug must use lowercase letters, numbers, and hyphens" }, { status: 400 });
    }
    if (Object.hasOwn(body, "type") && (!body.type.trim() || body.type.length > 80)) {
      return NextResponse.json({ error: "Room type is required and must be 80 characters or fewer" }, { status: 400 });
    }
    if (Object.hasOwn(body, "status") && !["available", "occupied", "maintenance", "reserved"].includes(body.status)) {
      return NextResponse.json({ error: "Room status is invalid" }, { status: 400 });
    }
    if (Object.hasOwn(body, "capacity") && (!Number.isInteger(Number(body.capacity)) || Number(body.capacity) < 1)) {
      return NextResponse.json({ error: "Capacity must be a positive whole number" }, { status: 400 });
    }
    for (const field of ["size_sqft", "floor", "sort_order"]) {
      const minimum = field === "floor" || field === "sort_order" ? 0 : 1;
      if (Object.hasOwn(body, field) && body[field] != null && (!Number.isInteger(Number(body[field])) || Number(body[field]) < minimum)) {
        return NextResponse.json({ error: `${field} must be a whole number of at least ${minimum}` }, { status: 400 });
      }
    }
    for (const field of ["amenities", "features", "images"]) {
      if (Object.hasOwn(body, field) && (!Array.isArray(body[field]) || body[field].length > 50 || body[field].some((item) => typeof item !== "string" || item.length > 2000))) {
        return NextResponse.json({ error: `${field} must be a list of text values` }, { status: 400 });
      }
    }
    if (Object.hasOwn(body, "is_featured") && typeof body.is_featured !== "boolean") {
      return NextResponse.json({ error: "is_featured must be a boolean" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("rooms")
      .update({ ...body, ...(body.is_active === false ? { archived_at: new Date().toISOString() } : body.is_active === true ? { archived_at: null } : {}) })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Room update failed:", error.message);
    return NextResponse.json({ error: "Unable to update room" }, { status: 500 });
  }
}

// DELETE /api/rooms/[id] - archive instead of deleting records referenced by bookings.
export async function DELETE(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { id } = await params;
    const { data, error } = await supabaseAdmin
      .from("rooms")
      .update({ is_active: false, archived_at: new Date().toISOString() })
      .eq("id", id)
      .select("id, name, is_active")
      .single();
    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Room archive failed:", error.message);
    return NextResponse.json({ error: "Unable to archive room" }, { status: 500 });
  }
}
