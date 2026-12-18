import twilio from "twilio";

const credentials = [
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN,
  process.env.TWILIO_FROM_NUMBER,
];

export function isTwilioConfigured() {
  return credentials.every(Boolean);
}

export async function sendBookingConfirmationSms({ to, bookingRef, roomName, checkIn }) {
  if (!isTwilioConfigured()) {
    throw new Error("Twilio requires TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_FROM_NUMBER");
  }
  if (typeof to !== "string" || !/^\+[1-9]\d{7,14}$/.test(to)) {
    throw new Error("Guest phone must be in E.164 format to send SMS");
  }

  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  return client.messages.create({
    from: process.env.TWILIO_FROM_NUMBER,
    to,
    body: `The Rajmahal Grand: booking ${bookingRef} for ${roomName} on ${checkIn} is confirmed. We look forward to welcoming you.`,
  });
}
