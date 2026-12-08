import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = localFont({
  src: "../../public/fonts/playfair-display-latin.woff2",
  variable: "--font-playfair-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kainat Adeel — Computer Science, AI & Research",
  description: "Computer Science, artificial intelligence, research, software, and creative media by Kainat Adeel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><SiteHeader />{children}</body>
    </html>
  );
}
