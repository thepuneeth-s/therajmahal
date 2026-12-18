import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const categories = new Set(["romance", "weddings", "family", "festivals", "wellness", "business"]);

function validateOffer(body) {
  return body && typeof body === "object"
    && typeof body.name === "string" && body.name.trim().length > 0 && body.name.length <= 160
    && typeof body.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)
    && categories.has(body.category)
    && typeof body.short_description === "string" && body.short_description.length <= 500
    && typeof body.image === "string" && body.image.length <= 2000
    && typeof body.discount_label === "string" && body.discount_label.length <= 80
    && typeof body.duration === "string" && body.duration.length <= 120
    && (body.original_price == null || (Number.isFinite(Number(body.original_price)) && Number(body.original_price) >= 0))
    && (body.package_price == null || (Number.isFinite(Number(body.package_price)) && Number(body.package_price) >= 0))
    && (body.requires_quote === true || (body.package_price != null && body.original_price != null))
    && typeof body.valid_until === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.valid_until)
    && Array.isArray(body.inclusions)
    && body.inclusions.length <= 50 && body.inclusions.every((item) => typeof item === "string" && item.length <= 500)
    && typeof body.is_active === "boolean"
    && typeof body.is_featured === "boolean"
    && typeof body.requires_quote === "boolean";
}

function toRecord(body, id, sortOrder) {
  const discount = body.discount_label.match(/^(\d+(?:\.\d+)?)%\s*OFF$/i);
  return {
    id,
    name: body.name.trim(),
    slug: body.slug,
    description: body.description?.trim() || body.short_description.trim(),
    short_description: body.short_description.trim(),
    category: body.category,
    discount_type: discount ? "percentage" : null,
    discount_value: discount ? Number(discount[1]) : null,
    original_price: body.original_price,
    package_price: body.package_price,
    discount_label: body.discount_label,
    duration: body.duration,
    valid_from: body.valid_from || null,
    valid_until: body.valid_until,
    room_types: [],
    inclusions: body.inclusions,
    terms: body.terms || null,
    image: body.image,
    tag: body.tag || "",
    is_active: body.is_active !== false,
    is_featured: Boolean(body.is_featured),
    requires_quote: Boolean(body.requires_quote),
    sort_order: Number.isInteger(body.sort_order) ? body.sort_order : sortOrder,
  };
}

export async function GET(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { data, error } = await supabaseAdmin
      .from("offers")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Admin offer listing failed:", error.message);
    return NextResponse.json({ error: "Unable to load offer inventory" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const body = await request.json();
    if (!validateOffer(body)) {
      return NextResponse.json({ error: "Offer details are invalid" }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from("offers")
      .insert(toRecord(body, randomUUID(), 1000))
      .select()
      .single();
    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error("Offer creation failed:", error.message);
    return NextResponse.json({ error: "Unable to create offer" }, { status: 500 });
  }
}
