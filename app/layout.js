import "./globals.css";

export const metadata = {
  title: "The Rajmahal Grand Hotels — Where Every Guest Is Maharaja",
  description:
    "Experience the grandeur of Indian royalty at The Rajmahal Grand Hotels. Luxury rooms, royal dining at Darbaar, Ayurvedic spa at Sukoon Mahal, and world-class hospitality.",
  keywords: [
    "luxury hotel",
    "rajmahal",
    "palace hotel",
    "indian heritage hotel",
    "royal hotel india",
    "maharaja suite",
  ],
  openGraph: {
    title: "The Rajmahal Grand Hotels",
    description: "Where Every Guest Is Maharaja",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
