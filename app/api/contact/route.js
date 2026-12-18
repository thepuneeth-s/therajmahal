import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";

// POST /api/contact
export async function POST(request) {
  try {
    const { name, email, phone, type, message } = await request.json();

    if (typeof name !== "string" || !name.trim() || name.length > 120
      || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254
      || typeof message !== "string" || !message.trim() || message.length > 5000
      || (phone != null && (typeof phone !== "string" || phone.length > 40))
      || (type != null && (typeof type !== "string" || type.length > 80))) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
    }


    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone || null,
        inquiry_type: type || "General Inquiry",
        message: message.trim(),
        status: "new",
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Message sent successfully" }, { status: 201 });
  } catch (error) {
    console.error("Contact message submission failed:", error.message);
    return NextResponse.json({ error: "Unable to submit your message" }, { status: 500 });
  }
}
