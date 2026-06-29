import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { ScrollProgress, CursorGlow, AmbientBackground } from "@/components/Ambient";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  fallback: ["Space Grotesk", "Manrope", "sans-serif"],
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  fallback: ["Manrope", "sans-serif"],
});

const SITE_URL = "https://apexora.agency";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ApexOra Growth Agency | Premium Design, Development & Digital Growth",
    template: "%s | ApexOra Growth Agency",
  },
  description:
    "ApexOra Growth Agency delivers premium graphic design, packaging design, UI/UX, web development, and digital marketing for e-commerce, supplement, peptide, and SaaS brands worldwide.",
  keywords: [
    "design agency",
    "packaging design",
    "supplement packaging",
    "peptide label design",
    "UI/UX design agency",
    "Next.js development agency",
    "Shopify development",
    "digital marketing agency",
    "branding agency",
  ],
  authors: [{ name: "ApexOra Growth Agency" }],
  openGraph: {
    title: "ApexOra Growth Agency | Premium Design, Development & Digital Growth",
    description:
      "Premium design, development, and growth solutions for e-commerce, supplement, peptide, and SaaS brands worldwide.",
    url: SITE_URL,
    siteName: "ApexOra Growth Agency",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ApexOra Growth Agency",
    description: "Premium design, development, and digital growth for ambitious brands.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "ApexOra Growth Agency",
    url: SITE_URL,
    description:
      "Premium design, development, and digital marketing agency serving e-commerce, supplement, peptide, and SaaS brands worldwide.",
    areaServed: "Worldwide",
    sameAs: [
      "https://facebook.com",
      "https://instagram.com",
      "https://linkedin.com",
    ],
    makesOffer: [
      "Graphic Design",
      "Packaging Design",
      "UI/UX Design",
      "Web Development",
      "Digital Marketing",
    ],
  };

  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Loader />
        <ScrollProgress />
        <CursorGlow />
        <AmbientBackground />
        <Navbar />
        <main className="relative z-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
