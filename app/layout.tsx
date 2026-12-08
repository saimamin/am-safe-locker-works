import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "AM Safe & Locker Works — Bank Security Equipment Manufacturer",
    template: "%s | AM Safe & Locker Works",
  },
  description:
    "Manufacturer of bank locker cabinets, cash safes, strong room doors, fireproof safes and office steel furniture. Secure, reliable, trusted — made in Gujranwala, Pakistan.",
  keywords: [
    "safes",
    "bank lockers",
    "cash safe",
    "strong room door",
    "fireproof safe",
    "steel furniture",
    "Gujranwala",
    "Pakistan",
  ],
  openGraph: {
    title: "AM Safe & Locker Works",
    description:
      "Secure | Reliable | Trusted. Bank security equipment manufactured in Gujranwala, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('am-safe-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.toggle('dark',t==='dark');}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body className={`${body.variable} ${display.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
