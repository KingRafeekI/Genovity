import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "./brand-v2.css";
import "./hero-poster.css";
import "./brand-v2-tweaks.css"; import "./header-light.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://genovity.com"),
  alternates: { canonical: "/" },
  title: {
    default: "Genovity | Offshore Software Engineering",
    template: "%s | Genovity",
  },
  description:
    "Genovity builds, tests and supports software for banking, telecom and product companies. Delivery from Cairo, Egypt.",
  applicationName: "Genovity",
  openGraph: {
    type: "website",
    siteName: "Genovity",
    title: "Genovity | Offshore Software Engineering",
    description: "Software engineering and delivery from Cairo, Egypt for banking, telecom and product companies.",
    url: "https://genovity.com/",
    images: [{ url: "/brand/og-genovity.png", width: 1200, height: 630, alt: "Genovity — offshore software engineering from Cairo, Egypt" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Genovity | Offshore Software Engineering",
    description: "Software engineering and delivery from Cairo, Egypt for banking, telecom and product companies.",
    images: ["/brand/og-genovity.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <ScrollReveal />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
