import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { REWARDS } from "@/lib/loyalty-rewards";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;

    const requestedLimit = Number.parseInt(new URL(request.url).searchParams.get("limit") || "20", 10);
    if (!Number.isFinite(requestedLimit)) {
      return NextResponse.json({ error: "Invalid limit" }, { status: 400 });
    }
    const limit = Math.min(100, Math.max(1, requestedLimit));
    const { data, error } = await supabaseAdmin
      .from("loyalty_transactions")
      .select("id, booking_id, type, points, description, created_at")
      .eq("user_id", auth.user.id)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return NextResponse.json({ transactions: data || [] });
  } catch (error) {
    console.error("Loyalty history read failed:", error.message);
    return NextResponse.json({ error: "Unable to load loyalty history" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { auth, response } = await authorizeRequest(request);
    if (response) return response;

    const { rewardId } = await request.json();
    const reward = REWARDS.find((item) => item.id === rewardId && item.available);
    if (!reward) {
      return NextResponse.json({ error: "This reward is not available" }, { status: 400 });
    }

    const { data: pointsRemaining, error: redemptionError } = await supabaseAdmin.rpc(
      "redeem_loyalty_points",
      {
        p_user_id: auth.user.id,
        p_points: reward.points,
        p_description: reward.name,
      }
    );

    if (redemptionError) throw redemptionError;
    if (pointsRemaining === null) {
      return NextResponse.json({ error: "You do not have enough points for this reward" }, { status: 409 });
    }

    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("loyalty_points, loyalty_tier")
      .eq("id", auth.user.id)
      .single();
    if (profileError) throw profileError;

    return NextResponse.json({ reward, profile });
  } catch (error) {
    console.error("Loyalty redemption failed:", error.message);
    return NextResponse.json({ error: "Unable to redeem this reward right now" }, { status: 500 });
  }
}