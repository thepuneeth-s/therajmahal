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

export default function ReviewRequest({
  guestName = "Guest",
  bookingRef = "RMG-000000",
  roomName = "Maharaja Suite",
  checkOut = "2024-12-23",
  reviewUrl = "https://therajmahalgrand.com/dashboard/bookings",
}) {
  return (
    <Html>
      <Head />
      <Preview>How was your stay? — The Rajmahal Grand</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>The Rajmahal Grand</Text>
            <Text style={tagline}>Where Heritage Meets Luxury</Text>
          </Section>

          <Section style={banner}>
            <Heading style={bannerHeading}>How Was Your Royal Experience?</Heading>
            <Text style={bannerSub}>We would love to hear from you</Text>
          </Section>

          <Section style={content}>
            <Text style={greeting}>Dear {guestName},</Text>
            <Text style={paragraph}>
              Thank you for choosing The Rajmahal Grand for your recent stay in
              our {roomName}. We hope you had a truly memorable experience.
            </Text>
            <Text style={paragraph}>
              Your feedback is invaluable to us and helps us continue delivering
              exceptional hospitality. Would you take a moment to share your thoughts?
            </Text>
          </Section>

          <Section style={{ textAlign: "center", padding: "16px 40px" }}>
            <Text style={ctaButton}>
              Share Your Review
            </Text>
            <Text style={{ fontSize: "12px", color: "#888", margin: "8px 0 0" }}>
              Visit your dashboard to leave a review
            </Text>
          </Section>

          <Section style={content}>
            <Text style={paragraph}>
              As a token of our appreciation, you will earn <strong>200 bonus loyalty points</strong> for
              submitting a review.
            </Text>
          </Section>

          <Section style={starsSection}>
            <Text style={starsText}>★ ★ ★ ★ ★</Text>
            <Text style={{ fontSize: "12px", color: "#888", textAlign: "center" }}>
              Rate your experience
            </Text>
          </Section>

          <Hr style={divider} />

          <Section style={content}>
            <Text style={paragraph}>
              We look forward to welcoming you back. Until then, the palace gates
              remain open for you.
            </Text>
            <Text style={{ ...paragraph, fontStyle: "italic" }}>
              With warm regards,
              <br />
              The Rajmahal Grand Team
            </Text>
          </Section>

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
const bannerHeading = { color: goldColor, fontSize: "22px", margin: "0" };
const bannerSub = { color: "#ccc", fontSize: "14px", margin: "6px 0 0" };
const content = { padding: "24px 40px" };
const greeting = { fontSize: "18px", color: "#333", margin: "0 0 12px" };
const paragraph = { fontSize: "14px", color: "#555", lineHeight: "1.6", margin: "4px 0" };
const divider = { borderColor: "#e5e5e5", margin: "16px 0" };
const ctaButton = {
  display: "inline-block",
  backgroundColor: brandColor,
  color: "#ffffff",
  padding: "14px 32px",
  borderRadius: "4px",
  fontSize: "16px",
  fontWeight: "bold",
  letterSpacing: "1px",
  textDecoration: "none",
};
const starsSection = { padding: "16px 40px", textAlign: "center" };
const starsText = { fontSize: "32px", color: goldColor, letterSpacing: "8px", margin: "0" };
const footer = { backgroundColor: "#1a1a1a", padding: "24px 40px", textAlign: "center" };
const footerText = { color: "#999", fontSize: "12px", margin: "2px 0" };
