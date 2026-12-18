import { NextResponse } from "next/server";
import { ADMIN_MFA_COOKIE } from "@/lib/admin-mfa";

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_MFA_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
