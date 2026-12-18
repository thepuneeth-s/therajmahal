import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { OFFERS } from "../lib/offers.js";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const validCategories = new Set(["romance", "weddings", "family", "festivals", "wellness", "business"]);

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local before syncing offers.");
}

if (OFFERS.length !== 18 || OFFERS.some((offer) => !validCategories.has(offer.category))) {
  throw new Error("Expected 18 packages in the six configured offer categories.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function toDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) throw new Error(`Invalid offer date: ${value}`);
  return date.toISOString().slice(0, 10);
}

function toOfferRecord(offer, sortOrder, existingId) {
  const discountPercent = offer.discount.match(/^(\d+(?:\.\d+)?)%\s*OFF$/i);
  const validUntil = toDate(offer.validUntil);
  const today = new Date().toISOString().slice(0, 10);
  const nightCount = offer.duration.match(/^(\d+)\s*Nights?/i);

  return {
    id: existingId || randomUUID(),
    name: offer.title,
    slug: offer.id,
    description: offer.subtitle,
    short_description: offer.subtitle,
    category: offer.category,
    discount_type: discountPercent ? "percentage" : null,
    discount_value: discountPercent ? Number(discountPercent[1]) : null,
    original_price: offer.originalPrice,
    package_price: offer.price,
    discount_label: offer.discount,
    min_nights: nightCount ? Number(nightCount[1]) : 1,
    duration: offer.duration,
    valid_from: null,
    valid_until: validUntil,
    room_types: [],
    inclusions: offer.includes,
    terms: null,
    image: offer.image,
    tag: offer.tag,
    is_active: validUntil >= today,
    is_featured: Boolean(offer.featured),
    requires_quote: Boolean(offer.isEnquiry),
    sort_order: sortOrder,
  };
}

async function syncOffers() {
  const { data: existingOffers, error: existingError } = await supabase
    .from("offers")
    .select("id, slug");
  if (existingError) throw existingError;

  const existingIds = new Map(existingOffers.map((offer) => [offer.slug, offer.id]));
  const records = OFFERS.map((offer, index) =>
    toOfferRecord(offer, index + 1, existingIds.get(offer.id)),
  );

  console.log(`Supabase project: ${new URL(supabaseUrl).host}`);
  console.log(`Existing offers: ${existingOffers.length}`);
  console.log(`Packages to sync: ${records.length}`);

  if (!process.argv.includes("--apply")) {
    console.log("Dry run only. No database changes made. Add --apply to sync.");
    return;
  }

  for (let offset = 0; offset < records.length; offset += 25) {
    const { error } = await supabase
      .from("offers")
      .upsert(records.slice(offset, offset + 25), { onConflict: "slug" });
    if (error) throw error;
  }

  const { data: syncedOffers, error: verifyError } = await supabase
    .from("offers")
    .select("slug, category, is_active")
    .in("slug", records.map((offer) => offer.slug));
  if (verifyError) throw verifyError;

  const expectedActiveByCategory = new Map();
  for (const record of records) {
    if (record.is_active) {
      expectedActiveByCategory.set(
        record.category,
        (expectedActiveByCategory.get(record.category) || 0) + 1,
      );
    }
  }

  const actualActiveByCategory = new Map();
  for (const offer of syncedOffers) {
    if (!offer.is_active) continue;
    actualActiveByCategory.set(
      offer.category,
      (actualActiveByCategory.get(offer.category) || 0) + 1,
    );
  }

  if (syncedOffers.length !== OFFERS.length || [...validCategories].some((category) => {
    return (actualActiveByCategory.get(category) || 0) !== (expectedActiveByCategory.get(category) || 0);
  })) {
    throw new Error("Offer sync verification failed; saved package count or active status did not match the configured data.");
  }

  console.log("Offers synced and verified:");
  for (const category of validCategories) {
    const categoryOffers = records.filter((offer) => offer.category === category);
    const activeCount = actualActiveByCategory.get(category) || 0;
    console.log(`  ${category}: ${activeCount} active, ${categoryOffers.length - activeCount} expired`);
  }
}

syncOffers().catch((error) => {
  console.error(`Offer sync failed: ${error.message}`);
  process.exitCode = 1;
});
