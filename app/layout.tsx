import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { FloatingReserveButton } from "@/components/floating-reserve-button";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { StickyMobileBar } from "@/components/sticky-mobile-bar";
import { createMetadata } from "@/lib/seo";

import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = createMetadata({
  title: "Oasis Twist Dine | Luxury Fine Dining Experience",
  description:
    "Oasis Twist Dine Restaurant in Tacloban City offers a cinematic fine dining experience, private celebrations, seasonal tasting menus, and immersive hospitality."
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${serif.variable} ${sans.variable} min-h-screen bg-background text-foreground`}
      >
        <Navbar />
        <main className="overflow-x-hidden pb-24 xl:pb-0">{children}</main>
        <Footer />
        <FloatingReserveButton />
        <StickyMobileBar />
      </body>
    </html>
  );
}
