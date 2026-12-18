import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("offers")
      .select("name, slug, description, short_description, category, original_price, package_price, discount_label, duration, valid_until, tag, is_featured, requires_quote, inclusions, image, sort_order")
      .eq("is_active", true)
      .or(`valid_until.is.null,valid_until.gte.${new Date().toISOString().slice(0, 10)}`)
      .order("sort_order", { ascending: true });

    if (error) throw error;

    return NextResponse.json(data.map((offer) => ({
      id: offer.slug,
      title: offer.name,
      subtitle: offer.short_description || "",
      description: offer.description || "",
      image: offer.image || "",
      discount: offer.discount_label || "",
      originalPrice: offer.original_price == null ? null : Number(offer.original_price),
      price: offer.package_price == null ? null : Number(offer.package_price),
      priceLabel: offer.requires_quote ? "Custom quote" : null,
      duration: offer.duration || "",
      validUntil: offer.valid_until,
      tag: offer.tag || "",
      category: offer.category,
      featured: offer.is_featured,
      isEnquiry: offer.requires_quote,
      includes: offer.inclusions || [],
    })));
  } catch (error) {
    console.error("Offer listing failed:", error.message);
    return NextResponse.json({ error: "Unable to load offers" }, { status: 500 });
  }
}
