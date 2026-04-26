import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Talerang — Building Work-Ready Graduates",
    template: "%s | Talerang",
  },
  description:
    "India's leading work-readiness platform. From Harvard Business School origins to 400+ corporate partners — we bridge the gap between education and employment.",
  keywords: [
    "Talerang",
    "work ready",
    "internship",
    "career readiness",
    "India EdTech",
    "Harvard case studies",
    "campus to corporate",
    "Future CEOs",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Talerang",
    title: "Talerang — Building Work-Ready Graduates",
    description:
      "India's leading work-readiness platform bridging education and employment since 2013.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${dmSerif.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-amber focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content" className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
