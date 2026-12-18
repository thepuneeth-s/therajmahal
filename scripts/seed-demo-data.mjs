import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import nextEnv from "@next/env";
import { EXTRAS } from "../lib/constants.js";

nextEnv.loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const apply = process.argv.includes("--apply");
const productionHosts = new Set(["therajmahalgrand.vercel.app", "therajmahalgrand.com"]);
const activeStatuses = ["pending", "confirmed", "checked-in"];

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Configure the Supabase URL and service-role key in .env.local first.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const guests = [
  { name: "Aarav Demo Guest", city: "Jaipur", state: "Rajasthan", country: "India", nationality: "IN", phone: "+919876000101" },
  { name: "Anaya Demo Guest", city: "Mumbai", state: "Maharashtra", country: "India", nationality: "IN", phone: "+919876000102" },
  { name: "Vivaan Demo Guest", city: "New Delhi", state: "Delhi", country: "India", nationality: "IN", phone: "+919876000103" },
  { name: "Diya Demo Guest", city: "Bengaluru", state: "Karnataka", country: "India", nationality: "IN", phone: "+919876000104" },
  { name: "Arjun Demo Guest", city: "London", state: "England", country: "United Kingdom", nationality: "GB", phone: "+447700900101" },
  { name: "Isha Demo Guest", city: "New York", state: "New York", country: "United States", nationality: "US", phone: "+12025550106" },
  { name: "Kabir Demo Guest", city: "Dubai", state: "Dubai", country: "United Arab Emirates", nationality: "AE", phone: "+971500000107" },
  { name: "Mira Demo Guest", city: "Singapore", state: "Singapore", country: "Singapore", nationality: "SG", phone: "+6580000108" },
  { name: "Reyansh Demo Guest", city: "Toronto", state: "Ontario", country: "Canada", nationality: "CA", phone: "+14165550109" },
  { name: "Saanvi Demo Guest", city: "Hyderabad", state: "Telangana", country: "India", nationality: "IN", phone: "+919876000110" },
  { name: "Vihaan Demo Guest", city: "Chennai", state: "Tamil Nadu", country: "India", nationality: "IN", phone: "+919876000111" },
  { name: "Myra Demo Guest", city: "Sydney", state: "New South Wales", country: "Australia", nationality: "AU", phone: "+61400000112" },
].map((guest, index) => ({
  ...guest,
  email: `demo.guest.${String(index + 1).padStart(2, "0")}@example.com`,
}));

function stableUuid(value) {
  const bytes = createHash("sha1").update(`rajmahal-demo:${value}`).digest().subarray(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function stableReference(key) {
  return `DEMO-RMG-${createHash("sha256").update(key).digest("hex").slice(0, 20).toUpperCase()}`;
}

const today = new Date();
const utcToday = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));

function dateOffset(days) {
  const date = new Date(utcToday);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function timestampOffset(days, hour = 12) {
  const date = new Date(utcToday);
  date.setUTCDate(date.getUTCDate() + days);
  date.setUTCHours(hour, 0, 0, 0);
  return date.toISOString();
}

function getGuest(index) {
  return guests[index % guests.length];
}

function makeBooking({ key, guestIndex, createdAt, checkIn, checkOut, status, paymentStatus, rated = false }) {
  return {
    id: stableUuid(`booking:${key}`),
    booking_ref: stableReference(key),
    guestIndex,
    check_in: checkIn,
    check_out: checkOut,
    nights: Math.round((Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) / 86400000),
    guests: 1 + (guestIndex % 3),
    status,
    payment_status: paymentStatus,
    rated,
    created_at: createdAt,
    sms_opt_in: false,
    sms_status: "not_requested",
    email_status: "not_requested",
    special_requests: "Demo reservation created for dashboard testing.",
  };
}

function buildBookings() {
  const recentRevenue = [];
  for (let dayOffset = 4; dayOffset >= 0; dayOffset -= 1) {
    for (let slot = 0; slot < 3; slot += 1) {
      const key = `recent-${dayOffset}-${slot}`;
      const inHouse = dayOffset >= 3 && slot === 2;
      const checkInOffset = inHouse ? -1 : 5 + dayOffset + slot;
      const checkOutOffset = inHouse ? 2 : checkInOffset + 2 + (slot === 1 ? 1 : 0);
      recentRevenue.push(makeBooking({
        key,
        guestIndex: (dayOffset * 3 + slot) % guests.length,
        createdAt: timestampOffset(-dayOffset, 9 + slot),
        checkIn: dateOffset(checkInOffset),
        checkOut: dateOffset(checkOutOffset),
        status: inHouse ? "checked-in" : "confirmed",
        paymentStatus: "paid",
      }));
    }
  }

  const completedStays = Array.from({ length: 5 }, (_, index) => makeBooking({
    key: `history-${index + 1}`,
    guestIndex: index,
    createdAt: timestampOffset(-45 - index * 4, 10),
    checkIn: dateOffset(-60 - index * 4),
    checkOut: dateOffset(-58 - index * 4),
    status: "checked-out",
    paymentStatus: "paid",
    rated: true,
  }));

  const pendingBookings = Array.from({ length: 3 }, (_, index) => makeBooking({
    key: `pending-${index + 1}`,
    guestIndex: index + 5,
    createdAt: timestampOffset(-index, 14),
    checkIn: dateOffset(12 + index * 4),
    checkOut: dateOffset(14 + index * 4),
    status: "pending",
    paymentStatus: "pending",
  }));

  const failedBooking = makeBooking({
    key: "payment-failed-1",
    guestIndex: 8,
    createdAt: timestampOffset(-1, 16),
    checkIn: dateOffset(25),
    checkOut: dateOffset(27),
    status: "pending",
    paymentStatus: "failed",
  });

  return [...recentRevenue, ...completedStays, ...pendingBookings, failedBooking];
}

function priceBooking(booking, room) {
  const guest = getGuest(booking.guestIndex);
  const selectedExtras = booking.guestIndex % 4 === 0
    ? [EXTRAS.find((extra) => extra.id === "breakfast-buffet")]
    : booking.guestIndex % 5 === 0
      ? [EXTRAS.find((extra) => extra.id === "spa-session")]
      : [];
  const extras = selectedExtras.filter(Boolean);
  const roomTotal = Number(room.base_price) * booking.nights;
  const extrasTotal = extras.reduce((sum, extra) => sum + extra.price, 0);
  const tax = Math.round((roomTotal + extrasTotal) * 0.18 * 100) / 100;
  const totalAmount = roomTotal + extrasTotal + tax;
  const pointsEarned = booking.payment_status === "paid" ? Math.max(100, Math.floor(totalAmount / 100)) : 0;

  return {
    ...booking,
    user_id: guest.id,
    room_id: room.id,
    guest_name: guest.name,
    guest_email: guest.email,
    guest_phone: guest.phone,
    guests: Math.min(booking.guests, Number(room.capacity) || 2),
    extras: extras.map((extra) => extra.id),
    room_total: roomTotal,
    extras_total: extrasTotal,
    tax,
    total_amount: totalAmount,
    loyalty_points_earned: pointsEarned,
    terms_accepted_at: booking.created_at,
  };
}

function overlaps(left, right) {
  return left.check_in < right.check_out && left.check_out > right.check_in;
}

async function loadExistingDemoUsers() {
  const usersByEmail = new Map();
  for (let page = 1; ; page += 1) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    for (const user of data.users) {
      usersByEmail.set(user.email?.toLowerCase(), user);
    }
    if (data.users.length < 1000) break;
  }
  return usersByEmail;
}

async function getPlan() {
  const { data: rooms, error: roomError } = await supabase
    .from("rooms")
    .select("id, name, type, status, capacity, base_price")
    .order("slug");
  if (roomError) throw roomError;

  const bookings = buildBookings();
  const references = bookings.map((booking) => booking.booking_ref);
  const [{ data: existingDemoBookings, error: demoError }, { data: activeBookings, error: activeError }] = await Promise.all([
    supabase.from("bookings").select("id, booking_ref, room_id, status, check_in, check_out").in("booking_ref", references),
    supabase.from("bookings").select("id, room_id, status, check_in, check_out").in("status", activeStatuses),
  ]);
  if (demoError) throw demoError;
  if (activeError) throw activeError;

  const existingByReference = new Map((existingDemoBookings || []).map((booking) => [booking.booking_ref, booking]));
  const existingDemoRoomIds = new Set((existingDemoBookings || []).map((booking) => booking.room_id));
  const candidates = rooms.filter((room) => room.status === "available" || existingDemoRoomIds.has(room.id));
  const usedRoomIds = new Set();
  const assignedBookings = [];

  for (const booking of bookings) {
    const existing = existingByReference.get(booking.booking_ref);
    const possibleRooms = [
      ...(existing ? rooms.filter((room) => room.id === existing.room_id) : []),
      ...candidates,
    ];
    const room = possibleRooms.find((candidate) => {
      if (!candidate || usedRoomIds.has(candidate.id)) return false;
      const hasConflict = (activeBookings || []).some((activeBooking) => {
        if (activeBooking.id === existing?.id || activeBooking.room_id !== candidate.id) return false;
        return overlaps(booking, activeBooking);
      });
      return !hasConflict;
    });

    if (!room) {
      throw new Error("Not enough conflict-free rooms for demo stays. Sync inventory or choose a staging database with more available rooms.");
    }
    usedRoomIds.add(room.id);
    assignedBookings.push(priceBooking(booking, room));
  }

  return { rooms, assignedBookings, existingDemoBookings: existingDemoBookings || [], activeBookings: activeBookings || [] };
}

function makeDemoOffers() {
  const todayDate = dateOffset(0);
  const validUntil = dateOffset(180);
  return [
    {
      slug: "demo-royal-weekend",
      name: "Demo · Royal Weekend Escape",
      description: "Sample two-night palace stay with breakfast and a guided heritage walk.",
      short_description: "Sample two-night stay with breakfast and a heritage walk.",
      category: "romance",
      discount_type: "percentage",
      discount_value: 15,
      original_price: 85000,
      package_price: 72250,
      discount_label: "15% OFF",
      min_nights: 2,
      duration: "2 Nights",
      valid_from: todayDate,
      valid_until: validUntil,
      room_types: [],
      inclusions: ["Two-night stay", "Daily breakfast", "Heritage walk"],
      terms: "Demo offer for preview use only.",
      image: "/assets/grand2.avif",
      tag: "SAMPLE",
      is_active: true,
      is_featured: true,
      requires_quote: false,
      sort_order: 9901,
    },
    {
      slug: "demo-wellness-retreat",
      name: "Demo · Palace Wellness Retreat",
      description: "Sample wellness package with spa treatment and private yoga.",
      short_description: "Sample spa and private yoga retreat.",
      category: "wellness",
      discount_type: "percentage",
      discount_value: 10,
      original_price: 64000,
      package_price: 57600,
      discount_label: "10% OFF",
      min_nights: 2,
      duration: "2 Nights",
      valid_from: todayDate,
      valid_until: validUntil,
      room_types: [],
      inclusions: ["Two-night stay", "Spa treatment", "Private yoga session"],
      terms: "Demo offer for preview use only.",
      image: "/assets/grand2.avif",
      tag: "SAMPLE",
      is_active: true,
      is_featured: false,
      requires_quote: false,
      sort_order: 9902,
    },
    {
      slug: "demo-family-palace-stay",
      name: "Demo · Family Palace Stay",
      description: "Sample family package with connecting room options and kids' club access.",
      short_description: "Sample family stay with kids' club access.",
      category: "family",
      discount_type: "fixed",
      discount_value: 5000,
      original_price: 95000,
      package_price: 90000,
      discount_label: "₹5,000 OFF",
      min_nights: 2,
      duration: "3 Nights",
      valid_from: todayDate,
      valid_until: validUntil,
      room_types: [],
      inclusions: ["Three-night stay", "Kids' club access", "Family dining credit"],
      terms: "Demo offer for preview use only.",
      image: "/assets/grand2.avif",
      tag: "SAMPLE",
      is_active: true,
      is_featured: false,
      requires_quote: false,
      sort_order: 9903,
    },
  ].map((offer) => ({ ...offer, id: stableUuid(`offer:${offer.slug}`) }));
}

function makeLoyaltyTransactions(bookings) {
  return bookings.filter((booking) => booking.payment_status === "paid").map((booking) => ({
    id: stableUuid(`loyalty:${booking.booking_ref}`),
    user_id: booking.user_id,
    booking_id: booking.id,
    type: "earned",
    points: booking.loyalty_points_earned,
    description: `Demo points earned for ${booking.booking_ref}`,
    created_at: booking.created_at,
  }));
}

function makeReviews(bookings) {
  const completed = bookings.filter((booking) => booking.status === "checked-out");
  return completed.map((booking, index) => ({
    id: stableUuid(`review:${booking.booking_ref}`),
    booking_id: booking.id,
    user_id: booking.user_id,
    room_id: booking.room_id,
    rating: [5, 4, 5, 4, 5][index % 5],
    title: ["A memorable palace stay", "Warm and attentive service", "Beautiful room and setting", "A relaxing visit", "Would happily return"][index % 5],
    comment: `Demo review for ${booking.rooms_name || "the room"}. Sample feedback for the hotel review dashboard.`,
    status: index < 3 ? "approved" : "pending",
    is_featured: index === 0,
    created_at: timestampOffset(-30 + index, 11),
  }));
}

function makeContactMessages() {
  return Array.from({ length: 4 }, (_, index) => {
    const guest = guests[index];
    return {
      id: stableUuid(`contact:${guest.email}`),
      name: guest.name,
      email: guest.email,
      phone: guest.phone,
      subject: ["Room enquiry", "Dining question", "Airport transfer", "Family stay"][index],
      inquiry_type: ["booking", "dining", "transport", "family"][index],
      message: `Sample enquiry from ${guest.name} for dashboard and contact workflow testing.`,
      status: index === 0 ? "new" : index === 1 ? "read" : "replied",
      created_at: timestampOffset(-index, 13),
    };
  });
}

function makeNewsletterSubscribers() {
  return guests.slice(0, 6).map((guest) => ({
    email: guest.email,
    subscribed: true,
  }));
}

function ensureSafeApply(projectRef) {
  const appHost = process.env.NEXT_PUBLIC_APP_URL
    ? new URL(process.env.NEXT_PUBLIC_APP_URL).hostname.toLowerCase()
    : "";

  if (process.env.NODE_ENV === "production" || productionHosts.has(appHost)) {
    throw new Error("Refusing to apply demo data to a production environment.");
  }
  if (process.env.DEMO_DATA_ALLOW_APPLY !== "true") {
    throw new Error("Set DEMO_DATA_ALLOW_APPLY=true in a non-production .env.local to explicitly enable demo writes.");
  }
  if (process.env.DEMO_DATA_PROJECT_REF !== projectRef) {
    throw new Error(`Set DEMO_DATA_PROJECT_REF=${projectRef} only after confirming this is your non-production Supabase project.`);
  }
  if (!process.env.DEMO_GUEST_PASSWORD || process.env.DEMO_GUEST_PASSWORD.length < 12) {
    throw new Error("Set DEMO_GUEST_PASSWORD to a unique test password of at least 12 characters.");
  }
}

async function createOrLoadDemoUsers() {
  const usersByEmail = await loadExistingDemoUsers();
  const result = [];

  for (const guest of guests) {
    let user = usersByEmail.get(guest.email);
    if (user && user.user_metadata?.demo_seed !== true) {
      throw new Error(`Refusing to modify existing non-demo auth user ${guest.email}.`);
    }
    if (!user) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: guest.email,
        password: process.env.DEMO_GUEST_PASSWORD,
        email_confirm: true,
        user_metadata: { full_name: guest.name, phone: guest.phone, demo_seed: true },
      });
      if (error) throw error;
      user = data.user;
      usersByEmail.set(guest.email, user);
    }
    result.push({ ...guest, id: user.id });
  }
  return result;
}

async function applyPlan(plan) {
  ensureSafeApply(new URL(supabaseUrl).hostname.split(".")[0]);
  const users = await createOrLoadDemoUsers();
  const guestsByEmail = new Map(users.map((guest) => [guest.email, guest]));
  const bookings = plan.assignedBookings.map(({ guestIndex, ...booking }) => {
    const guest = getGuest(guestIndex);
    const account = guestsByEmail.get(guest.email);
    return { ...booking, user_id: account.id, guest_name: account.name, guest_email: account.email, guest_phone: account.phone };
  });
  const { data: existingProfiles, error: profileReadError } = await supabase
    .from("profiles")
    .select("id, role")
    .in("id", users.map((guest) => guest.id));
  if (profileReadError) throw profileReadError;
  if ((existingProfiles || []).some((profile) => profile.role !== "guest")) {
    throw new Error("A demo account is assigned a non-guest role. No demo profile rows were changed.");
  }

  const loyaltyTransactions = makeLoyaltyTransactions(bookings);
  const pointsByUser = new Map();
  const staysByUser = new Map();
  const spendingByUser = new Map();
  for (const booking of bookings) {
    pointsByUser.set(booking.user_id, (pointsByUser.get(booking.user_id) || 0) + booking.loyalty_points_earned);
    if (booking.status === "checked-out" || booking.status === "checked-in") {
      staysByUser.set(booking.user_id, (staysByUser.get(booking.user_id) || 0) + 1);
    }
    if (booking.payment_status === "paid") {
      spendingByUser.set(booking.user_id, (spendingByUser.get(booking.user_id) || 0) + Number(booking.total_amount));
    }
  }
  const profiles = users.map((guest) => ({
    id: guest.id,
    email: guest.email,
    full_name: guest.name,
    phone: guest.phone,
    city: guest.city,
    state: guest.state,
    country: guest.country,
    nationality: guest.nationality,
    role: "guest",
    loyalty_points: pointsByUser.get(guest.id) || 0,
    total_stays: staysByUser.get(guest.id) || 0,
    total_spent: spendingByUser.get(guest.id) || 0,
    notification_email: false,
    notification_sms: false,
    notification_push: false,
    preferences: { demo_data: true },
  }));

  const completedBookings = bookings.filter((booking) => booking.status === "checked-out");
  const reviews = makeReviews(completedBookings.map((booking) => ({
    ...booking,
    rooms_name: plan.rooms.find((room) => room.id === booking.room_id)?.name,
  })));
  const offers = makeDemoOffers();
  const contacts = makeContactMessages();
  const subscribers = makeNewsletterSubscribers();

  const writes = [
    ["profiles", supabase.from("profiles").upsert(profiles, { onConflict: "id" })],
    ["bookings", supabase.from("bookings").upsert(bookings, { onConflict: "booking_ref" })],
    ["loyalty transactions", supabase.from("loyalty_transactions").upsert(loyaltyTransactions, { onConflict: "id" })],
    ["reviews", supabase.from("reviews").upsert(reviews, { onConflict: "id" })],
    ["offers", supabase.from("offers").upsert(offers, { onConflict: "slug" })],
    ["contact messages", supabase.from("contact_messages").upsert(contacts, { onConflict: "id" })],
    ["newsletter subscribers", supabase.from("newsletter_subscribers").upsert(subscribers, { onConflict: "email" })],
  ];

  for (const [label, request] of writes) {
    const { error } = await request;
    if (error) throw new Error(`Unable to seed ${label}: ${error.message}`);
  }

  const occupiedRoomIds = [...new Set(bookings
    .filter((booking) => booking.status === "checked-in")
    .map((booking) => booking.room_id))];
  if (occupiedRoomIds.length) {
    const { error } = await supabase
      .from("rooms")
      .update({ status: "occupied" })
      .in("id", occupiedRoomIds)
      .eq("status", "available");
    if (error) throw new Error(`Unable to mark demo in-house rooms occupied: ${error.message}`);
  }

  console.log("Demo data applied. No real emails, SMS messages, or payments were sent.");
  console.log(`  Guest accounts: ${users.length} (for example: ${users[0].email})`);
  console.log(`  Bookings: ${bookings.length}, including ${bookings.filter((booking) => booking.payment_status === "paid").length} paid demo bookings`);
  console.log(`  Revenue records: 3 paid demo bookings on each of the last 5 days`);
  console.log(`  Reviews: ${reviews.length}; Offers: ${offers.length}; Contact enquiries: ${contacts.length}; Subscribers: ${subscribers.length}`);
}

async function main() {
  const projectRef = new URL(supabaseUrl).hostname.split(".")[0];
  const plan = await getPlan();
  if (plan.rooms.length < 24) {
    throw new Error(`Expected at least 24 physical rooms, found ${plan.rooms.length}. Run the inventory sync on this non-production project first.`);
  }

  console.log(`Supabase project: ${projectRef}`);
  console.log(`Production app host configured: ${productionHosts.has(process.env.NEXT_PUBLIC_APP_URL ? new URL(process.env.NEXT_PUBLIC_APP_URL).hostname.toLowerCase() : "")}`);
  console.log(`Physical rooms available for planning: ${plan.rooms.filter((room) => room.status === "available").length}`);
  console.log(`Demo guest accounts: ${guests.length} (reserved example.com addresses)`);
  console.log(`Demo bookings: ${plan.assignedBookings.length}`);
  console.log("Paid bookings created across the most recent five days: 15 (3 per day)");
  console.log("Additional data: 5 completed stays, 3 pending bookings, 1 failed payment, 5 reviews, 3 offers, 4 enquiries, 6 newsletter subscriptions, loyalty transactions, and 2 in-house rooms.");

  if (!apply) {
    console.log("\nDry run only. No database changes made. Configure a non-production project and add --apply to seed it.");
    return;
  }

  await applyPlan(plan);
}

main().catch((error) => {
  console.error(`Demo data seed failed: ${error.message}`);
  process.exitCode = 1;
});