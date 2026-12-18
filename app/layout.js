import "./globals.css";
import Providers from "@/components/auth/Providers";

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
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
