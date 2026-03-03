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
  Row,
  Column,
} from "@react-email/components";

const brandColor = "#8B0000";
const goldColor = "#D4AF37";

export default function BookingCancellation({
  guestName = "Guest",
  bookingRef = "RMG-000000",
  roomName = "Maharaja Suite",
  checkIn = "2024-12-20",
  checkOut = "2024-12-23",
  refundAmount = "₹74,700",
}) {
  return (
    <Html>
      <Head />
      <Preview>Booking Cancelled — {bookingRef} | The Rajmahal Grand</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>The Rajmahal Grand</Text>
            <Text style={tagline}>Where Heritage Meets Luxury</Text>
          </Section>

          <Section style={banner}>
            <Heading style={bannerHeading}>Booking Cancelled</Heading>
          </Section>

          <Section style={content}>
            <Text style={greeting}>Dear {guestName},</Text>
            <Text style={paragraph}>
              We have processed the cancellation for your reservation. We are sorry
              to see you go and hope to welcome you in the future.
            </Text>
          </Section>

          <Section style={detailsBox}>
            <Row>
              <Column style={detailCol}>
                <Text style={detailLabel}>Booking Ref</Text>
                <Text style={detailValue}>{bookingRef}</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={detailLabel}>Room</Text>
                <Text style={detailValue}>{roomName}</Text>
              </Column>
            </Row>
            <Row>
              <Column style={detailCol}>
                <Text style={detailLabel}>Check-in</Text>
                <Text style={detailValue}>{checkIn}</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={detailLabel}>Check-out</Text>
                <Text style={detailValue}>{checkOut}</Text>
              </Column>
            </Row>
            <Hr style={divider} />
            <Text style={detailLabel}>Refund Amount</Text>
            <Text style={{ ...detailValue, color: brandColor, fontWeight: "bold", fontSize: "18px" }}>
              {refundAmount}
            </Text>
            <Text style={paragraph}>
              The refund will be processed to your original payment method within
              5-7 business days.
            </Text>
          </Section>

          <Section style={content}>
            <Text style={paragraph}>
              If you have any questions about the cancellation or refund, please
              contact our reservations team.
            </Text>
          </Section>

          <Hr style={divider} />

          <Section style={footer}>
            <Text style={footerText}>The Rajmahal Grand Hotels</Text>
            <Text style={footerText}>+91 141 234 5678 | reservations@therajmahalgrand.com</Text>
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
const bannerHeading = { color: "#ff6b6b", fontSize: "22px", margin: "0" };
const content = { padding: "24px 40px" };
const greeting = { fontSize: "18px", color: "#333", margin: "0 0 12px" };
const paragraph = { fontSize: "14px", color: "#555", lineHeight: "1.6", margin: "4px 0" };
const detailsBox = { margin: "0 40px", padding: "24px", backgroundColor: "#FAF0E6", borderRadius: "8px" };
const divider = { borderColor: "#e5e5e5", margin: "16px 0" };
const detailCol = { width: "50%", padding: "4px 0" };
const detailLabel = { fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#888", margin: "0 0 2px" };
const detailValue = { fontSize: "15px", color: "#333", margin: "0 0 8px" };
const footer = { backgroundColor: "#1a1a1a", padding: "24px 40px", textAlign: "center" };
const footerText = { color: "#999", fontSize: "12px", margin: "2px 0" };
