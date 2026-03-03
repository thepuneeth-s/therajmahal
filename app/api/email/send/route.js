import { NextResponse } from "next/server";
import { resend } from "../../../lib/resend";

// POST /api/email/send
export async function POST(request) {
  try {
    const { to, subject, template, data } = await request.json();

    if (!to || !subject) {
      return NextResponse.json({ error: "Recipient and subject are required" }, { status: 400 });
    }

    const result = await resend.emails.send({
      from: "The Rajmahal Grand <noreply@therajmahalgrand.com>",
      to,
      subject,
      html: generateEmailHTML(template, data),
    });

    return NextResponse.json({ success: true, messageId: result.id });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

function generateEmailHTML(template, data) {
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
            <p>Dear ${data?.guestName || "Guest"},</p>
            <p>Your booking has been confirmed!</p>
            <div style="background:white; padding:20px; border-radius:8px; margin:20px 0; border: 1px solid #D4AF3740;">
              <p><strong>Booking Ref:</strong> ${data?.bookingRef || ""}</p>
              <p><strong>Room:</strong> ${data?.roomName || ""}</p>
              <p><strong>Check-in:</strong> ${data?.checkIn || ""}</p>
              <p><strong>Check-out:</strong> ${data?.checkOut || ""}</p>
              <p><strong>Total:</strong> ₹${data?.total || ""}</p>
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
            <p>Dear ${data?.guestName || "Guest"},</p>
            <p>Your booking <strong>${data?.bookingRef || ""}</strong> has been cancelled.</p>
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
            <p>Dear ${data?.name || "Guest"},</p>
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
            <p>${data?.message || "Thank you for choosing The Rajmahal Grand Hotels."}</p>
          </div>
        </div>
      `;
  }
}
