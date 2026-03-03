import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
  Row,
  Column,
} from "@react-email/components";

const brandColor = "#8B0000";
const goldColor = "#D4AF37";

export default function BookingConfirmation({
  guestName = "Guest",
  bookingRef = "RMG-000000",
  roomName = "Maharaja Suite",
  checkIn = "2024-12-20",
  checkOut = "2024-12-23",
  nights = 3,
  guests = 2,
  totalAmount = "₹74,700",
  specialRequests = "",
}) {
  return (
    <Html>
      <Head />
      <Preview>Booking Confirmed — {bookingRef} | The Rajmahal Grand</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Text style={logoText}>The Rajmahal Grand</Text>
            <Text style={tagline}>Where Heritage Meets Luxury</Text>
          </Section>

          {/* Banner */}
          <Section style={banner}>
            <Heading style={bannerHeading}>Booking Confirmed ✓</Heading>
            <Text style={bannerSub}>Your royal experience awaits</Text>
          </Section>

          {/* Greeting */}
          <Section style={content}>
            <Text style={greeting}>Dear {guestName},</Text>
            <Text style={paragraph}>
              Thank you for choosing The Rajmahal Grand. We are delighted to
              confirm your reservation. Below are your booking details:
            </Text>
          </Section>

          {/* Booking Details */}
          <Section style={detailsBox}>
            <Text style={detailsTitle}>Booking Reference</Text>
            <Text style={refCode}>{bookingRef}</Text>
            <Hr style={divider} />
            <Row>
              <Column style={detailCol}>
                <Text style={detailLabel}>Room</Text>
                <Text style={detailValue}>{roomName}</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={detailLabel}>Guests</Text>
                <Text style={detailValue}>{guests}</Text>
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
            <Row>
              <Column style={detailCol}>
                <Text style={detailLabel}>Nights</Text>
                <Text style={detailValue}>{nights}</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={detailLabel}>Total Amount</Text>
                <Text style={{ ...detailValue, color: brandColor, fontWeight: "bold" }}>
                  {totalAmount}
                </Text>
              </Column>
            </Row>
            {specialRequests && (
              <>
                <Hr style={divider} />
                <Text style={detailLabel}>Special Requests</Text>
                <Text style={detailValue}>{specialRequests}</Text>
              </>
            )}
          </Section>

          {/* Info Section */}
          <Section style={content}>
            <Text style={subheading}>Important Information</Text>
            <Text style={paragraph}>• Check-in time: 2:00 PM | Check-out time: 12:00 PM</Text>
            <Text style={paragraph}>• Please carry a valid government-issued photo ID</Text>
            <Text style={paragraph}>• Early check-in and late check-out subject to availability</Text>
            <Text style={paragraph}>• Free cancellation up to 48 hours before check-in</Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>The Rajmahal Grand Hotels</Text>
            <Text style={footerText}>123 Palace Road, Jaipur, Rajasthan 302001</Text>
            <Text style={footerText}>+91 141 234 5678 | reservations@therajmahalgrand.com</Text>
            <Text style={footerSmall}>
              This is an automated message. Please do not reply directly.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#FAF0E6",
  fontFamily: "'Georgia', 'Times New Roman', serif",
};

const container = {
  margin: "0 auto",
  maxWidth: "600px",
  backgroundColor: "#ffffff",
};

const header = {
  backgroundColor: brandColor,
  padding: "30px 40px",
  textAlign: "center",
};

const logoText = {
  color: goldColor,
  fontSize: "28px",
  fontWeight: "bold",
  margin: "0",
  letterSpacing: "1px",
};

const tagline = {
  color: "#ffffff",
  fontSize: "12px",
  letterSpacing: "3px",
  textTransform: "uppercase",
  margin: "8px 0 0",
};

const banner = {
  backgroundColor: "#1a1a1a",
  padding: "24px 40px",
  textAlign: "center",
};

const bannerHeading = {
  color: goldColor,
  fontSize: "22px",
  margin: "0",
};

const bannerSub = {
  color: "#cccccc",
  fontSize: "14px",
  margin: "6px 0 0",
};

const content = {
  padding: "24px 40px",
};

const greeting = {
  fontSize: "18px",
  color: "#333333",
  margin: "0 0 12px",
};

const paragraph = {
  fontSize: "14px",
  color: "#555555",
  lineHeight: "1.6",
  margin: "4px 0",
};

const subheading = {
  fontSize: "16px",
  fontWeight: "bold",
  color: brandColor,
  margin: "0 0 12px",
};

const detailsBox = {
  margin: "0 40px",
  padding: "24px",
  backgroundColor: "#FAF0E6",
  borderRadius: "8px",
  border: `1px solid ${goldColor}33`,
};

const detailsTitle = {
  fontSize: "12px",
  textTransform: "uppercase",
  letterSpacing: "2px",
  color: "#888888",
  textAlign: "center",
  margin: "0 0 4px",
};

const refCode = {
  fontSize: "24px",
  fontWeight: "bold",
  color: brandColor,
  textAlign: "center",
  margin: "0 0 16px",
  letterSpacing: "2px",
};

const divider = {
  borderColor: "#e5e5e5",
  margin: "16px 0",
};

const detailCol = {
  width: "50%",
  padding: "4px 0",
};

const detailLabel = {
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  color: "#888888",
  margin: "0 0 2px",
};

const detailValue = {
  fontSize: "15px",
  color: "#333333",
  margin: "0 0 8px",
};

const footer = {
  backgroundColor: "#1a1a1a",
  padding: "24px 40px",
  textAlign: "center",
};

const footerText = {
  color: "#999999",
  fontSize: "12px",
  margin: "2px 0",
};

const footerSmall = {
  color: "#666666",
  fontSize: "10px",
  margin: "12px 0 0",
};
