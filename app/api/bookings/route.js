import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { EXTRAS } from "@/lib/constants";
import { authorizeRequest, getAuthContext } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getRoomTypeSlug } from "@/lib/room-utils";

export const dynamic = "force-dynamic";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (typeof value !== "string" || !datePattern.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function nightsBetween(checkIn, checkOut) {
  return (Date.parse(`${checkOut}T00:00:00.000Z`) - Date.parse(`${checkIn}T00:00:00.000Z`)) / 86400000;
}

export async function GET(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;

    const { searchParams } = new URL(request.url);
    const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const requestedLimit = Number.parseInt(searchParams.get("limit") || "10", 10);
    if (!Number.isFinite(requestedPage) || !Number.isFinite(requestedLimit)) {
      return NextResponse.json({ error: "Invalid pagination values" }, { status: 400 });
    }
    const page = Math.max(1, requestedPage);
    const limit = Math.min(100, Math.max(1, requestedLimit));
    const status = searchParams.get("status");
    const query = supabaseAdmin
      .from("bookings")
      .select("*, rooms(name, slug, type, images, thumbnail, base_price, amenities)", { count: "exact" })
      .order("created_at", { ascending: false })
      .range((page - 1) * limit, page * limit - 1);

    if (status && status !== "all") query.eq("status", status);
    if (auth.role !== "admin") query.eq("user_id", auth.user.id);

    const { data, error, count } = await query;
    if (error) throw error;

    return NextResponse.json({
      bookings: data || [],
      total: count || 0,
      page,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch (error) {
    console.error("Booking list failed:", error.message);
    return NextResponse.json({ error: "Unable to load bookings" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      room_id: roomId,
      check_in: checkIn,
      check_out: checkOut,
      guests,
      guest_name: guestName,
      guest_email: guestEmail,
      guest_phone: guestPhone,
      sms_opt_in: smsOptIn = false,
      special_requests: specialRequests,
      terms_accepted: termsAccepted,
      extras = [],
    } = body || {};

    if (!roomId || !isValidDate(checkIn) || !isValidDate(checkOut) || nightsBetween(checkIn, checkOut) < 1) {
      return NextResponse.json({ error: "Choose a room and valid check-in/check-out dates" }, { status: 400 });
    }
    if (checkIn < new Date().toISOString().slice(0, 10)) {
      return NextResponse.json({ error: "Check-in date cannot be in the past" }, { status: 400 });
    }
    if (!Number.isInteger(guests) || guests < 1) {
      return NextResponse.json({ error: "Guest count must be a positive whole number" }, { status: 400 });
    }
    if (typeof guestName !== "string" || !guestName.trim() || guestName.trim().length > 120) {
      return NextResponse.json({ error: "A valid guest name is required" }, { status: 400 });
    }
    if (typeof guestEmail !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail) || guestEmail.length > 254) {
      return NextResponse.json({ error: "A valid guest email is required" }, { status: 400 });
    }
    if (guestPhone != null && (typeof guestPhone !== "string" || guestPhone.length > 40)) {
      return NextResponse.json({ error: "Phone number is invalid" }, { status: 400 });
    }
    if (specialRequests != null && (typeof specialRequests !== "string" || specialRequests.length > 2000)) {
      return NextResponse.json({ error: "Special requests must be 2000 characters or fewer" }, { status: 400 });
    }
    if (typeof smsOptIn !== "boolean" || (smsOptIn && (typeof guestPhone !== "string" || !/^\+[1-9]\d{7,14}$/.test(guestPhone.replace(/[\s()-]/g, ""))))) {
      return NextResponse.json({ error: "A valid international phone number is required for SMS updates" }, { status: 400 });
    }
    if (termsAccepted !== true) {
      return NextResponse.json({ error: "Terms and cancellation policy must be accepted" }, { status: 400 });
    }
    if (!Array.isArray(extras) || extras.length > EXTRAS.length || new Set(extras).size !== extras.length) {
      return NextResponse.json({ error: "Selected add-ons are invalid" }, { status: 400 });
    }
    const selectedExtras = extras.map((id) => EXTRAS.find((extra) => extra.id === id));
    if (selectedExtras.some((extra) => !extra)) {
      return NextResponse.json({ error: "Selected add-ons are invalid" }, { status: 400 });
    }

    const auth = await getAuthContext(request);
    if (auth && auth.user.email?.toLowerCase() !== guestEmail.toLowerCase()) {
      return NextResponse.json({ error: "Booking email must match the signed-in account" }, { status: 403 });
    }

    const { data: requestedRoom, error: roomError } = await supabaseAdmin
      .from("rooms")
      .select("id, name, slug, type, base_price, capacity, status, is_active, sort_order")
      .eq("id", roomId)
      .single();
    if (roomError || !requestedRoom || !requestedRoom.is_active) {
      return NextResponse.json({ error: "Room type is not available" }, { status: 404 });
    }

    const typeSlug = getRoomTypeSlug(requestedRoom.slug);
    let candidates = [requestedRoom];
    if (typeSlug !== requestedRoom.slug) {
      const { data: roomUnits, error: unitsError } = await supabaseAdmin
        .from("rooms")
        .select("id, name, slug, type, base_price, capacity, status, is_active, sort_order")
        .eq("type", requestedRoom.type)
        .eq("is_active", true)
        .eq("status", "available")
        .like("slug", `${typeSlug}-%`)
        .order("sort_order", { ascending: true });
      if (unitsError) throw unitsError;
      const exactUnits = (roomUnits || []).filter((candidate) =>
        candidate.slug.startsWith(`${typeSlug}-`)
        && /^\d+$/.test(candidate.slug.slice(typeSlug.length + 1))
      );
      candidates = exactUnits;
    } else if (requestedRoom.status !== "available") {
      return NextResponse.json({ error: "Room is not available" }, { status: 409 });
    }

    candidates = candidates.filter((candidate) => candidate.status === "available" && candidate.is_active);
    if (!candidates.length) {
      return NextResponse.json({ error: "No rooms of this type are available" }, { status: 409 });
    }
    if (!candidates.some((candidate) => guests <= candidate.capacity)) {
      return NextResponse.json({ error: "Guest count exceeds room capacity" }, { status: 400 });
    }

    const nights = nightsBetween(checkIn, checkOut);
    const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    const bookingRef = `RMG-${new Date().getFullYear()}-${randomBytes(12).toString("hex").toUpperCase()}`;

    const pendingExpiry = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const { error: expireError } = await supabaseAdmin
      .from("bookings")
      .update({ status: "cancelled" })
      .in("room_id", candidates.map((candidate) => candidate.id))
      .eq("status", "pending")
      .eq("payment_status", "pending")
      .lt("created_at", pendingExpiry)
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);
    if (expireError) throw expireError;

    const { data: conflicts, error: conflictsError } = await supabaseAdmin
      .from("bookings")
      .select("room_id")
      .in("room_id", candidates.map((candidate) => candidate.id))
      .in("status", ["pending", "confirmed", "checked-in"])
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);
    if (conflictsError) throw conflictsError;

    const occupiedIds = new Set((conflicts || []).map((booking) => booking.room_id));
    const availableCandidates = candidates.filter((candidate) =>
      !occupiedIds.has(candidate.id) && guests <= candidate.capacity
    );
    if (!availableCandidates.length) {
      return NextResponse.json({ error: "No rooms of this type are available for those dates" }, { status: 409 });
    }

    let booking;
    let assignedRoom;
    for (const candidate of availableCandidates) {
      const roomTotal = Number(candidate.base_price) * nights;
      const tax = Math.round((roomTotal + extrasTotal) * 0.18 * 100) / 100;
      const totalAmount = Math.round((roomTotal + extrasTotal + tax) * 100) / 100;
      const { data, error } = await supabaseAdmin
        .from("bookings")
        .insert({
          booking_ref: bookingRef,
          room_id: candidate.id,
          user_id: auth?.user.id || null,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          guest_name: guestName.trim(),
          guest_email: guestEmail.trim().toLowerCase(),
          guest_phone: guestPhone?.replace(/[\s()-]/g, "") || null,
          sms_opt_in: smsOptIn,
          sms_status: smsOptIn ? "pending" : "not_requested",
          email_status: "pending",
          terms_accepted_at: new Date().toISOString(),
          special_requests: specialRequests?.trim() || null,
          extras: selectedExtras.map((extra) => extra.id),
          nights,
          room_total: roomTotal,
          extras_total: extrasTotal,
          tax,
          total_amount: totalAmount,
          status: "pending",
          payment_status: "pending",
        })
        .select("id, booking_ref, total_amount, payment_status, room_id")
        .single();

      if (!error) {
        booking = data;
        assignedRoom = candidate;
        break;
      }
      if (error.code !== "23P01") throw error;
    }

    if (!booking) {
      return NextResponse.json({ error: "No rooms of this type are available for those dates" }, { status: 409 });
    }

    return NextResponse.json({
      booking,
      booking_ref: booking.booking_ref,
      room_name: assignedRoom.name,
      amount: booking.total_amount,
      currency: "inr",
    }, { status: 201 });
  } catch (error) {
    console.error("Booking creation failed:", error.message);
    return NextResponse.json({ error: "Unable to create booking" }, { status: 500 });
  }
}
