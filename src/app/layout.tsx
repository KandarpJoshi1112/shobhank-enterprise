import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shobhank Enterprise — Global Trade & Commerce | China-India",
  description:
    "Shobhank Enterprise bridges China and India with end-to-end trade solutions — sourcing, procurement, quality inspection, logistics, and manufacturing partnerships.",
  keywords: [
    "China India trade",
    "sourcing",
    "procurement",
    "quality inspection",
    "logistics",
    "import export",
    "Shobhank Enterprise",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
