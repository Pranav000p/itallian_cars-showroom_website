import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Inter, Manrope, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisSmoothScroll from "@/components/ui/LenisSmoothScroll";
import { sitoConfig } from "@/config/sito.config";

export const dynamic = "force-dynamic";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: sitoConfig.seo.titolo,
  description: sitoConfig.seo.descrizione,
  keywords: sitoConfig.seo.keywords.join(", "),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="h-full antialiased dark">
      <body className={`${cormorant.variable} ${playfair.variable} ${inter.variable} ${manrope.variable} ${dmMono.variable} min-h-full flex flex-col bg-[#0A0A0A] text-[#FFFFFF]`}>
        <LenisSmoothScroll>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </LenisSmoothScroll>
      </body>
    </html>
  );
}


