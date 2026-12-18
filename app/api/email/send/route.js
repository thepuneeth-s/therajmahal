import { NextResponse } from "next/server";
import { getResendClient } from "@/lib/resend";
import { authorizeRequest } from "@/lib/auth-server";

// POST /api/email/send
export async function POST(request) {
  try {
    const { response } = await authorizeRequest(request, { admin: true });
    if (response) return response;
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "Email delivery is not configured" }, { status: 503 });
    }
    const { to, subject, template, data } = await request.json();

    if (typeof to !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)
      || typeof subject !== "string" || !subject.trim() || subject.length > 180) {
      return NextResponse.json({ error: "Recipient and subject are required" }, { status: 400 });
    }
    if (template && !["booking-confirmation", "booking-cancellation", "welcome"].includes(template)) {
      return NextResponse.json({ error: "Unsupported email template" }, { status: 400 });
    }

    const result = await getResendClient().emails.send({
      from: process.env.EMAIL_FROM || "The Rajmahal Grand <noreply@therajmahalgrand.com>",
      to,
      subject: subject.trim(),
      html: generateEmailHTML(template, data),
    });

    return NextResponse.json({ success: true, messageId: result.id });
  } catch (error) {
    console.error("Email send failed:", error.message);
    return NextResponse.json({ error: "Unable to send email" }, { status: 500 });
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function generateEmailHTML(template, data) {
  const safe = Object.fromEntries(
    Object.entries(data || {}).map(([key, value]) => [key, escapeHtml(value)])
  );
  const baseStyle = `
    font-family: 'Georgia', serif;
    max-width: 600px;
    margin: 0 auto;
    background: #FAF0E6;
    border: 1px solid #D4AF37;
  `;

  const headerStyle = `
    background: linear-gradient(135deg, #8B0000, #0D0D0D);
    padding: 30px;
    text-align: center;
    color: #D4AF37;
  `;

  switch (template) {
    case "booking-confirmation":
      return `
        <div style="${baseStyle}">
          <div style="${headerStyle}">
            <h1 style="margin:0; font-size:24px;">🏰 The Rajmahal Grand</h1>
            <p style="margin:5px 0 0; font-size:12px; color:#FAF0E6;">Booking Confirmation</p>
          </div>
          <div style="padding:30px;">
            <p>Dear ${safe.guestName || "Guest"},</p>
            <p>Your booking has been confirmed!</p>
            <div style="background:white; padding:20px; border-radius:8px; margin:20px 0; border: 1px solid #D4AF3740;">
              <p><strong>Booking Ref:</strong> ${safe.bookingRef || ""}</p>
              <p><strong>Room:</strong> ${safe.roomName || ""}</p>
              <p><strong>Check-in:</strong> ${safe.checkIn || ""}</p>
              <p><strong>Check-out:</strong> ${safe.checkOut || ""}</p>
              <p><strong>Total:</strong> ₹${safe.total || ""}</p>
            </div>
            <p>We look forward to welcoming you!</p>
            <p style="color:#8B0000; font-style:italic;">The Rajmahal Grand Hotels</p>
          </div>
        </div>
      `;

    case "booking-cancellation":
      return `
        <div style="${baseStyle}">
          <div style="${headerStyle}">
            <h1 style="margin:0; font-size:24px;">🏰 The Rajmahal Grand</h1>
            <p style="margin:5px 0 0; font-size:12px; color:#FAF0E6;">Booking Cancellation</p>
          </div>
          <div style="padding:30px;">
            <p>Dear ${safe.guestName || "Guest"},</p>
            <p>Your booking <strong>${safe.bookingRef || ""}</strong> has been cancelled.</p>
            <p>If a refund is applicable, it will be processed within 5-7 business days.</p>
            <p>We hope to host you in the future.</p>
            <p style="color:#8B0000; font-style:italic;">The Rajmahal Grand Hotels</p>
          </div>
        </div>
      `;

    case "welcome":
      return `
        <div style="${baseStyle}">
          <div style="${headerStyle}">
            <h1 style="margin:0; font-size:24px;">🏰 The Rajmahal Grand</h1>
            <p style="margin:5px 0 0; font-size:12px; color:#FAF0E6;">Welcome to Royal Rewards</p>
          </div>
          <div style="padding:30px;">
            <p>Dear ${safe.name || "Guest"},</p>
            <p>Welcome to The Rajmahal Grand family! Your Royal Rewards account is now active.</p>
            <p>As a Bronze member, you already enjoy:</p>
            <ul>
              <li>5% dining discount</li>
              <li>Welcome drink on arrival</li>
              <li>Late check-out (subject to availability)</li>
            </ul>
            <p>Start earning points with every stay!</p>
            <p style="color:#8B0000; font-style:italic;">The Rajmahal Grand Hotels</p>
          </div>
        </div>
      `;

    default:
      return `
        <div style="${baseStyle}">
          <div style="${headerStyle}">
            <h1 style="margin:0; font-size:24px;">🏰 The Rajmahal Grand</h1>
          </div>
          <div style="padding:30px;">
            <p>${safe.message || "Thank you for choosing The Rajmahal Grand Hotels."}</p>
          </div>
        </div>
      `;
  }
}
