import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function PATCH(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { slug } = await params;
    const body = await request.json();
    const fields = [
      "name", "description", "short_description", "category", "original_price",
      "package_price", "discount_label", "duration", "valid_until", "tag",
      "is_featured", "requires_quote", "inclusions", "image", "is_active", "sort_order",
    ];
    if (!body || Object.keys(body).length === 0 || Object.keys(body).some((key) => !fields.includes(key))) {
      return NextResponse.json({ error: "Offer update contains unsupported fields" }, { status: 400 });
    }
    const textLimits = {
      name: 160,
      description: 5000,
      short_description: 500,
      discount_label: 80,
      duration: 120,
      tag: 80,
      image: 2000,
    };
    if (Object.entries(textLimits).some(([field, limit]) => Object.hasOwn(body, field) && (
      typeof body[field] !== "string" || body[field].length > limit || (field === "name" && !body[field].trim())
    ))) {
      return NextResponse.json({ error: "Offer text fields are invalid or too long" }, { status: 400 });
    }
    if (Object.hasOwn(body, "package_price") && body.package_price != null && (!Number.isFinite(Number(body.package_price)) || Number(body.package_price) < 0)) {
      return NextResponse.json({ error: "Package price must be non-negative" }, { status: 400 });
    }
    if (Object.hasOwn(body, "original_price") && body.original_price != null && (!Number.isFinite(Number(body.original_price)) || Number(body.original_price) < 0)) {
      return NextResponse.json({ error: "Original price must be non-negative" }, { status: 400 });
    }
    if (Object.hasOwn(body, "category") && !["romance", "weddings", "family", "festivals", "wellness", "business"].includes(body.category)) {
      return NextResponse.json({ error: "Offer category is invalid" }, { status: 400 });
    }
    if (Object.hasOwn(body, "is_active") && typeof body.is_active !== "boolean") {
      return NextResponse.json({ error: "is_active must be a boolean" }, { status: 400 });
    }
    if (Object.hasOwn(body, "is_featured") && typeof body.is_featured !== "boolean") {
      return NextResponse.json({ error: "is_featured must be a boolean" }, { status: 400 });
    }
    if (Object.hasOwn(body, "requires_quote") && typeof body.requires_quote !== "boolean") {
      return NextResponse.json({ error: "requires_quote must be a boolean" }, { status: 400 });
    }
    if (Object.hasOwn(body, "inclusions") && (!Array.isArray(body.inclusions) || body.inclusions.some((item) => typeof item !== "string"))) {
      return NextResponse.json({ error: "Offer inclusions must be a list of text values" }, { status: 400 });
    }
    if (Object.hasOwn(body, "inclusions") && (body.inclusions.length > 50 || body.inclusions.some((item) => item.length > 500))) {
      return NextResponse.json({ error: "Offer inclusions must contain at most 50 items of 500 characters each" }, { status: 400 });
    }
    if (Object.hasOwn(body, "valid_until")) {
      const expiryDate = typeof body.valid_until === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.valid_until)
        ? new Date(`${body.valid_until}T00:00:00.000Z`)
        : null;
      if (!expiryDate || Number.isNaN(expiryDate.valueOf()) || expiryDate.toISOString().slice(0, 10) !== body.valid_until) {
        return NextResponse.json({ error: "Offer expiry date is invalid" }, { status: 400 });
      }
    }
    if (Object.hasOwn(body, "sort_order") && (!Number.isInteger(body.sort_order) || body.sort_order < 0)) {
      return NextResponse.json({ error: "Offer sort order must be a non-negative whole number" }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from("offers")
      .update(body)
      .eq("slug", slug)
      .select()
      .single();
    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Offer update failed:", error.message);
    return NextResponse.json({ error: "Unable to update offer" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { slug } = await params;
    const { data, error } = await supabaseAdmin
      .from("offers")
      .update({ is_active: false })
      .eq("slug", slug)
      .select("slug, is_active")
      .single();
    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Offer archive failed:", error.message);
    return NextResponse.json({ error: "Unable to archive offer" }, { status: 500 });
  }
}
