import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#064E3B",
};

export const metadata: Metadata = {
  title: {
    default: "EL IZZ TRAVEL GROUP | Biro Perjalanan Khusus Umroh Amanah & Terpercaya",
    template: "%s | EL IZZ TRAVEL GROUP",
  },
  description:
    "PT. EL IZZ TRAVEL GROUP menyediakan layanan perjalanan ibadah Umroh yang amanah, terencana, dan sesuai tuntunan Al-Qur'an dan As-Sunnah bersama pembimbing berpengalaman.",
  keywords: [
    "EL IZZ TRAVEL GROUP",
    "PT EL IZZ TRAVEL GROUP",
    "Travel Umroh Magetan",
    "Paket Umroh Syawwal 2027",
    "Umroh Sesuai Sunnah",
    "Biro Perjalanan Umroh Jawa Timur",
  ],
  openGraph: {
    title: "EL IZZ TRAVEL GROUP | Perjalanan Suci Menuju Baitullah",
    description:
      "Layanan khusus perjalanan ibadah Umroh dengan pendampingan jamaah, pembimbing berpengalaman, dan fasilitas terencana.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface-white text-ink-dark antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-emerald-deep focus:px-4 focus:py-2 focus:text-white"
        >
          Langsung ke konten utama
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
