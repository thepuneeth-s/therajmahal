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

export default function WelcomeEmail({
  guestName = "Guest",
  email = "guest@example.com",
  loyaltyPoints = 500,
}) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to The Rajmahal Grand — Your Royal Journey Begins</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>The Rajmahal Grand</Text>
            <Text style={tagline}>Where Heritage Meets Luxury</Text>
          </Section>

          <Section style={banner}>
            <Heading style={bannerHeading}>Welcome to Royalty</Heading>
            <Text style={bannerSub}>Your membership has been created</Text>
          </Section>

          <Section style={content}>
            <Text style={greeting}>Dear {guestName},</Text>
            <Text style={paragraph}>
              Welcome to The Rajmahal Grand family! We are honoured to have you
              as our guest and look forward to creating unforgettable experiences for you.
            </Text>
            <Text style={paragraph}>
              Your account has been created with the email <strong>{email}</strong>.
            </Text>
          </Section>

          {/* Loyalty Welcome */}
          <Section style={loyaltyBox}>
            <Text style={loyaltyTitle}>Royal Loyalty Program</Text>
            <Text style={loyaltyTier}>Bronze Member</Text>
            <Text style={pointsText}>{loyaltyPoints} Welcome Points</Text>
            <Hr style={{ borderColor: `${goldColor}44`, margin: "16px 0" }} />
            <Text style={loyaltyParagraph}>
              As a Bronze member, you already enjoy exclusive benefits:
            </Text>
            <Text style={benefit}>✦ Earn 1 point per ₹100 spent</Text>
            <Text style={benefit}>✦ Member-only rates and offers</Text>
            <Text style={benefit}>✦ Priority customer support</Text>
            <Text style={benefit}>✦ Birthday special treat</Text>
          </Section>

          <Section style={content}>
            <Text style={subheading}>What Awaits You</Text>
            <Text style={paragraph}>
              🏛️ <strong>5 Royal Room Categories</strong> — From serene garden rooms
              to the magnificent Diwan-i-Khas Grand Suite
            </Text>
            <Text style={paragraph}>
              🧘 <strong>World-class Wellness</strong> — Ayurvedic spa, yoga
              pavilion, and meditation gardens
            </Text>
            <Text style={paragraph}>
              🍽️ <strong>Culinary Excellence</strong> — Five dining venues
              serving royal Indian and international cuisine
            </Text>
            <Text style={paragraph}>
              🎭 <strong>Cultural Experiences</strong> — Heritage walks, classical
              music evenings, and art workshops
            </Text>
          </Section>

          <Section style={{ textAlign: "center", padding: "16px 40px" }}>
            <Text style={ctaButton}>Explore & Book Now</Text>
          </Section>

          <Hr style={divider} />

          <Section style={content}>
            <Text style={{ ...paragraph, fontStyle: "italic" }}>
              "A palace is not just a building — it is a promise of grandeur,
              comfort, and the timeless art of hospitality."
            </Text>
            <Text style={paragraph}>
              We look forward to your first visit.
            </Text>
            <Text style={{ ...paragraph, fontWeight: "bold" }}>
              The Rajmahal Grand Team
            </Text>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>The Rajmahal Grand Hotels</Text>
            <Text style={footerText}>123 Palace Road, Jaipur, Rajasthan 302001</Text>
            <Text style={footerText}>+91 141 234 5678 | info@therajmahalgrand.com</Text>
            <Text style={footerSmall}>
              You received this email because you created an account at The Rajmahal Grand.
            </Text>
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
const paragraph = { fontSize: "14px", color: "#555", lineHeight: "1.6", margin: "8px 0" };
const subheading = { fontSize: "16px", fontWeight: "bold", color: brandColor, margin: "0 0 12px" };
const divider = { borderColor: "#e5e5e5", margin: "16px 0" };
const loyaltyBox = {
  margin: "0 40px",
  padding: "24px",
  background: "linear-gradient(135deg, #1a1a1a 0%, #2a1a1a 100%)",
  borderRadius: "8px",
  border: `1px solid ${goldColor}44`,
  textAlign: "center",
};
const loyaltyTitle = { fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: goldColor, margin: "0 0 4px" };
const loyaltyTier = { fontSize: "22px", fontWeight: "bold", color: "#ffffff", margin: "0 0 4px" };
const pointsText = { fontSize: "14px", color: goldColor, margin: "0" };
const loyaltyParagraph = { fontSize: "13px", color: "#cccccc", margin: "0 0 8px" };
const benefit = { fontSize: "13px", color: "#ffffff", margin: "4px 0" };
const ctaButton = {
  display: "inline-block",
  backgroundColor: goldColor,
  color: "#1a1a1a",
  padding: "14px 32px",
  borderRadius: "4px",
  fontSize: "16px",
  fontWeight: "bold",
  letterSpacing: "1px",
};
const footer = { backgroundColor: "#1a1a1a", padding: "24px 40px", textAlign: "center" };
const footerText = { color: "#999", fontSize: "12px", margin: "2px 0" };
const footerSmall = { color: "#666", fontSize: "10px", margin: "12px 0 0" };
