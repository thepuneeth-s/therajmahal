import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";
import { authorizeRequest, getAuthContext } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

// GET /api/reviews/[id]
export async function GET(request, { params }) {
  try {
    const auth = await getAuthContext(request);
    const { id } = await params;
    const { data, error } = await supabase
      .from("reviews")
      .select("*, profiles(full_name), rooms(name)")
      .eq("id", id)
      .single();

    if (error) throw error;
    if (data.status !== "approved"
      && (!auth || (auth.role !== "admin" && data.user_id !== auth.user.id))) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    return NextResponse.json({ review: data });
  } catch (error) {
    console.error("Review read failed:", error.message);
    return NextResponse.json({ error: "Unable to load review" }, { status: 500 });
  }
}

// PATCH /api/reviews/[id] - Update review (approve/reject/respond)
export async function PATCH(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { id } = await params;
    const body = await request.json();
    const allowed = ["status", "response", "is_featured"];
    if (!body || Object.keys(body).some((key) => !allowed.includes(key))) {
      return NextResponse.json({ error: "Only review moderation fields may be updated" }, { status: 400 });
    }
    if (body.status && !["pending", "approved", "rejected", "flagged"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid review status" }, { status: 400 });
    }
    if (body.response != null && (typeof body.response !== "string" || body.response.length > 5000)) {
      return NextResponse.json({ error: "Response must be 5000 characters or fewer" }, { status: 400 });
    }
    if (body.is_featured != null && typeof body.is_featured !== "boolean") {
      return NextResponse.json({ error: "is_featured must be a boolean" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("reviews")
      .update(body)
      .eq("id", id)
      .select("*, profiles(full_name), rooms(name)")
      .single();

    if (error) throw error;
    return NextResponse.json({ review: data });
  } catch (error) {
    console.error("Review moderation failed:", error.message);
    return NextResponse.json({ error: "Unable to update review" }, { status: 500 });
  }
}

// DELETE /api/reviews/[id] - Remove a review
export async function DELETE(request, { params }) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    const { id } = await params;
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    console.error("Review deletion failed:", error.message);
    return NextResponse.json({ error: "Unable to delete review" }, { status: 500 });
  }
}
