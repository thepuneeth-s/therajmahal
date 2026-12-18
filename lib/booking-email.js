import { resend } from "@/lib/resend";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

export async function sendBookingConfirmationEmail(booking) {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not configured");
  const safe = {
    name: escapeHtml(booking.guest_name),
    ref: escapeHtml(booking.booking_ref),
    room: escapeHtml(booking.rooms?.name || "Your room"),
    checkIn: escapeHtml(booking.check_in),
    checkOut: escapeHtml(booking.check_out),
    total: escapeHtml(Number(booking.total_amount).toLocaleString("en-IN")),
  };
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM || "The Rajmahal Grand <noreply@therajmahalgrand.com>",
    to: booking.guest_email,
    subject: `Booking confirmed — ${booking.booking_ref}`,
    html: `
      <div style="font-family:Georgia,serif;max-width:600px;margin:auto;color:#171717">
        <h1 style="color:#8B0000">The Rajmahal Grand</h1>
        <p>Dear ${safe.name}, your payment has been received and your reservation is confirmed.</p>
        <p><strong>Booking reference:</strong> ${safe.ref}</p>
        <p><strong>Room:</strong> ${safe.room}</p>
        <p><strong>Check-in:</strong> ${safe.checkIn}</p>
        <p><strong>Check-out:</strong> ${safe.checkOut}</p>
        <p><strong>Total paid:</strong> ₹${safe.total}</p>
      </div>
    `,
  });
  if (error) throw new Error(error.message);
  if (!data?.id) throw new Error("Email provider did not return a message ID");
  return data.id;
}
