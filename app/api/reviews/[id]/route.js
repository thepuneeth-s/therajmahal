import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// GET /api/reviews/[id]
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { data, error } = await supabase
      .from("reviews")
      .select("*, profiles(full_name), rooms(name)")
      .eq("id", id)
      .single();

    if (error) throw error;
    return NextResponse.json({ review: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH /api/reviews/[id] - Update review (approve/reject/respond)
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const { data, error } = await supabase
      .from("reviews")
      .update(body)
      .eq("id", id)
      .select("*, profiles(full_name), rooms(name)")
      .single();

    if (error) throw error;
    return NextResponse.json({ review: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/reviews/[id] - Remove a review
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
