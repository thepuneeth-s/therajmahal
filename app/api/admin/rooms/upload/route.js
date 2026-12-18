import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/auth-server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);

export async function POST(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;

    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || typeof file.arrayBuffer !== "function" || !allowedTypes.has(file.type)) {
      return NextResponse.json({ error: "Upload a JPG, PNG, WebP, or AVIF photo" }, { status: 400 });
    }
    if (file.size < 1 || file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Room photos must be 10 MB or smaller" }, { status: 400 });
    }

    const extension = allowedTypes.get(file.type);
    const path = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${extension}`;
    const { error } = await supabaseAdmin.storage
      .from("room-images")
      .upload(path, Buffer.from(await file.arrayBuffer()), {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });
    if (error) throw error;

    const { data } = supabaseAdmin.storage.from("room-images").getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl }, { status: 201 });
  } catch (error) {
    console.error("Room photo upload failed:", error.message);
    return NextResponse.json({ error: "Unable to upload room photo" }, { status: 500 });
  }
}
