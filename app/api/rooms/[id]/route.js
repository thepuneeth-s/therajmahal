import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/rooms/[id]
export async function GET(request, { params }) {
  try {
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Room not found" }, { status: 404 });

    return NextResponse.json({ room: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH /api/rooms/[id]
export async function PATCH(request, { params }) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from("rooms")
      .update(body)
      .eq("id", params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ room: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
