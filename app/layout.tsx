import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "AM Safe & Locker Works — Bank Security Equipment Manufacturer",
    template: "%s | AM Safe & Locker Works",
  },
  description:
    "Manufacturer of bank locker cabinets, cash safes, strong room doors, fireproof safes and office steel furniture. Secure, reliable, trusted — made in Gujranwala, Pakistan.",
  keywords: ["safes", "bank lockers", "cash safe", "strong room door", "fireproof safe", "steel furniture", "Gujranwala", "Pakistan"],
  openGraph: {
    title: "AM Safe & Locker Works",
    description: "Secure | Reliable | Trusted. Bank security equipment manufactured in Gujranwala, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
