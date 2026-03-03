import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

const brandColor = "#8B0000";
const goldColor = "#D4AF37";

export default function CheckInReminder({
  guestName = "Guest",
  bookingRef = "RMG-000000",
  roomName = "Maharaja Suite",
  checkIn = "2024-12-20",
  checkOut = "2024-12-23",
}) {
  return (
    <Html>
      <Head />
      <Preview>Your stay is approaching! — The Rajmahal Grand</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>The Rajmahal Grand</Text>
            <Text style={tagline}>Where Heritage Meets Luxury</Text>
          </Section>

          <Section style={banner}>
            <Heading style={bannerHeading}>Your Stay Is Almost Here!</Heading>
            <Text style={bannerSub}>We are preparing your royal welcome</Text>
          </Section>

          <Section style={content}>
            <Text style={greeting}>Dear {guestName},</Text>
            <Text style={paragraph}>
              We are excited to welcome you to The Rajmahal Grand! Your stay is
              just around the corner, and we are making everything perfect for
              your arrival.
            </Text>
          </Section>

          <Section style={detailsBox}>
            <Text style={detailLabel}>Booking Reference</Text>
            <Text style={refCode}>{bookingRef}</Text>
            <Hr style={divider} />
            <Text style={detailLabel}>Room</Text>
            <Text style={detailValue}>{roomName}</Text>
            <Text style={detailLabel}>Check-in</Text>
            <Text style={detailValue}>{checkIn} — from 2:00 PM</Text>
            <Text style={detailLabel}>Check-out</Text>
            <Text style={detailValue}>{checkOut} — by 12:00 PM</Text>
          </Section>

          <Section style={content}>
            <Text style={subheading}>Before You Arrive</Text>
            <Text style={paragraph}>• Carry a valid photo ID for check-in</Text>
            <Text style={paragraph}>• Airport/station pickup can be arranged — call us 24h prior</Text>
            <Text style={paragraph}>• Special requests? Let us know at reservations@therajmahalgrand.com</Text>
            <Text style={paragraph}>• Download our app for contactless check-in</Text>

            <Text style={{ ...subheading, marginTop: "20px" }}>Arriving by Car?</Text>
            <Text style={paragraph}>
              Complimentary valet parking is available at the main entrance.
              Our doormen will be delighted to assist you.
            </Text>
          </Section>

          <Hr style={divider} />

          <Section style={footer}>
            <Text style={footerText}>The Rajmahal Grand Hotels</Text>
            <Text style={footerText}>123 Palace Road, Jaipur, Rajasthan 302001</Text>
            <Text style={footerText}>+91 141 234 5678</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#FAF0E6", fontFamily: "'Georgia', serif" };
const container = { margin: "0 auto", maxWidth: "600px", backgroundColor: "#ffffff" };
const header = { backgroundColor: brandColor, padding: "30px 40px", textAlign: "center" };
const logoText = { color: goldColor, fontSize: "28px", fontWeight: "bold", margin: "0" };
const tagline = { color: "#fff", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", margin: "8px 0 0" };
const banner = { backgroundColor: "#1a1a1a", padding: "24px 40px", textAlign: "center" };
const bannerHeading = { color: goldColor, fontSize: "22px", margin: "0" };
const bannerSub = { color: "#ccc", fontSize: "14px", margin: "6px 0 0" };
const content = { padding: "24px 40px" };
const greeting = { fontSize: "18px", color: "#333", margin: "0 0 12px" };
const paragraph = { fontSize: "14px", color: "#555", lineHeight: "1.6", margin: "4px 0" };
const subheading = { fontSize: "16px", fontWeight: "bold", color: brandColor, margin: "0 0 12px" };
const detailsBox = { margin: "0 40px", padding: "24px", backgroundColor: "#FAF0E6", borderRadius: "8px" };
const refCode = { fontSize: "24px", fontWeight: "bold", color: brandColor, textAlign: "center", margin: "0 0 16px", letterSpacing: "2px" };
const divider = { borderColor: "#e5e5e5", margin: "16px 0" };
const detailLabel = { fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#888", margin: "0 0 2px" };
const detailValue = { fontSize: "15px", color: "#333", margin: "0 0 12px" };
const footer = { backgroundColor: "#1a1a1a", padding: "24px 40px", textAlign: "center" };
const footerText = { color: "#999", fontSize: "12px", margin: "2px 0" };
