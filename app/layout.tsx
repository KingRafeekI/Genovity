import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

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
    default: "Genovity | Banking Technology, Telecom & Software Solutions",
    template: "%s | Genovity",
  },
  description:
    "Genovity combines software engineering services, banking technology and telecom-focused solutions for organisations. Based in Cairo, Egypt.",
  applicationName: "Genovity",
  openGraph: {
    type: "website",
    siteName: "Genovity",
    title: "Genovity | Banking Technology, Telecom & Software Solutions",
    description: "Software engineering services, banking technology and telecom-focused solutions from Cairo, Egypt.",
    url: "https://genovity.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Genovity | Banking Technology, Telecom & Software Solutions",
    description: "Software engineering and delivery from Cairo, Egypt for banking, telecom and product companies.",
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
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
