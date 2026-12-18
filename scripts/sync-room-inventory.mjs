import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { ROOM_TYPES } from "../lib/constants.js";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local before syncing inventory.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const inventoryCounts = {
  "maharaja-suite": 7,
  "royal-heritage": 8,
  "grand-deluxe": 8,
  "courtyard-room": 9,
  "throne-terrace": 10,
  "sheesh-mahal-suite": 16,
  "zenana-retreat": 17,
  "durbar-hall-suite": 10,
  "peacock-pavilion": 18,
  "hawa-mahal-room": 11,
  "royal-family-wing": 20,
  "diwan-e-khas": 6,
  "amber-fort-room": 8,
  "rani-mahal-suite": 10,
  "mughal-garden-villa": 5,
  "jodhpur-blue-room": 8,
  "lake-palace-suite": 18,
  "raja-hunting-lodge": 22,
  "celestial-observatory": 16,
  "golden-thar-tent": 17,
  "jaipur-pink-suite": 9,
};

const legacySlugStyles = {
  "palace-courtyard": "courtyard-room",
  "zenana-garden": "zenana-retreat",
  "diwan-i-khas": "diwan-e-khas",
};

const expectedTotal = Object.values(inventoryCounts).reduce((total, count) => total + count, 0);

function identifyUnit(slug) {
  const legacyStyle = legacySlugStyles[slug];
  if (legacyStyle) return { styleSlug: legacyStyle, unit: 1, legacy: true };

  if (ROOM_TYPES.some((room) => room.id === slug)) {
    return { styleSlug: slug, unit: 1, legacy: true };
  }

  const match = slug.match(/^(.*)-(\d{3})$/);
  if (!match || !inventoryCounts[match[1]]) return null;
  return { styleSlug: match[1], unit: Number(match[2]), legacy: false };
}

function toRoomRecord(template, unit, existing, styleIndex) {
  const unitLabel = String(unit).padStart(3, "0");
  const sizeMatch = template.size.match(/\d+/);
  const bedType = template.amenities.find((amenity) => /\b(bed|bunks)\b/i.test(amenity)) || null;

  return {
    id: existing?.id || randomUUID(),
    name: `${template.name} #${unitLabel}`,
    slug: `${template.id}-${unitLabel}`,
    type: template.id,
    description: template.description,
    short_description: template.description,
    base_price: template.basePrice,
    weekend_price: template.weekendPrice,
    capacity: template.capacity,
    size_sqft: sizeMatch ? Number(sizeMatch[0]) : null,
    bed_type: bedType,
    floor: null,
    view: null,
    status: existing?.status || "available",
    amenities: template.amenities,
    features: template.features,
    images: template.images,
    thumbnail: template.images[0] || null,
    is_featured: unit === 1 && Boolean(template.is_featured),
    sort_order: (styleIndex + 1) * 1000 + unit,
  };
}

async function syncInventory() {
  const missingStyles = ROOM_TYPES.filter((room) => !inventoryCounts[room.id]);
  const unknownStyles = Object.keys(inventoryCounts).filter(
    (style) => !ROOM_TYPES.some((room) => room.id === style),
  );
  if (missingStyles.length || unknownStyles.length || ROOM_TYPES.length !== 21) {
    throw new Error("The confirmed room counts do not match the website's 21 room styles.");
  }

  const { data: existingRooms, error: existingError } = await supabase
    .from("rooms")
    .select("id, slug, status");
  if (existingError) throw existingError;

  const existingByUnit = new Map();
  const legacySlugsToRename = [];

  for (const existing of existingRooms) {
    const identity = identifyUnit(existing.slug);
    if (!identity || identity.unit > inventoryCounts[identity.styleSlug]) {
      throw new Error(`Unexpected room "${existing.slug}". No records were changed.`);
    }

    const key = `${identity.styleSlug}:${identity.unit}`;
    if (existingByUnit.has(key)) {
      throw new Error(`Multiple existing rooms map to ${key}. No records were changed.`);
    }
    existingByUnit.set(key, existing);

    if (identity.legacy) {
      legacySlugsToRename.push({
        id: existing.id,
        slug: `${identity.styleSlug}-${String(identity.unit).padStart(3, "0")}`,
      });
    }
  }

  const desiredRooms = ROOM_TYPES.flatMap((template, styleIndex) => {
    const count = inventoryCounts[template.id];
    return Array.from({ length: count }, (_, index) => {
      const unit = index + 1;
      const existing = existingByUnit.get(`${template.id}:${unit}`);
      return toRoomRecord(template, unit, existing, styleIndex);
    });
  });

  if (desiredRooms.length !== expectedTotal) {
    throw new Error(`Inventory total mismatch: expected ${expectedTotal}, got ${desiredRooms.length}.`);
  }

  console.log(`Supabase project: ${new URL(supabaseUrl).host}`);
  console.log(`Current room records: ${existingRooms.length}`);
  console.log(`Requested physical room records: ${expectedTotal}`);
  for (const template of ROOM_TYPES) {
    console.log(`  ${template.name}: ${inventoryCounts[template.id]}`);
  }

  if (!process.argv.includes("--apply")) {
    console.log("\nDry run only. No database changes made. Add --apply to sync.");
    return;
  }

  for (const legacyRoom of legacySlugsToRename) {
    const { error } = await supabase
      .from("rooms")
      .update({ slug: legacyRoom.slug })
      .eq("id", legacyRoom.id);
    if (error) throw error;
  }

  for (let offset = 0; offset < desiredRooms.length; offset += 50) {
    const { error } = await supabase
      .from("rooms")
      .upsert(desiredRooms.slice(offset, offset + 50), { onConflict: "slug" });
    if (error) throw error;
  }

  const { data: syncedRooms, error: verifyError } = await supabase
    .from("rooms")
    .select("slug, type");
  if (verifyError) throw verifyError;

  if (syncedRooms.length !== expectedTotal) {
    throw new Error(`Verification failed: expected ${expectedTotal} room records, found ${syncedRooms.length}.`);
  }

  const actualByStyle = new Map();
  for (const room of syncedRooms) {
    actualByStyle.set(room.type, (actualByStyle.get(room.type) || 0) + 1);
  }
  for (const [style, count] of Object.entries(inventoryCounts)) {
    if (actualByStyle.get(style) !== count) {
      throw new Error(`Verification failed for ${style}: expected ${count}, found ${actualByStyle.get(style) || 0}.`);
    }
  }

  console.log(`\nInventory synced and verified: ${syncedRooms.length} room records.`);
}

syncInventory().catch((error) => {
  console.error(`Room inventory sync failed: ${error.message}`);
  process.exitCode = 1;
});
