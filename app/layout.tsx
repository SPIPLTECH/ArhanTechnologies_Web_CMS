import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Motion from "@/components/Motion";
import Preloader from "@/components/Preloader";
import { company } from "@/lib/content";
import "@/styles/foundation.css";
import "./globals.css";

const display = Manrope({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700", "800"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: `${company.name} — ${company.tagline}`, template: `%s · ${company.name}` },
  description:
    "Arhan Group connects Japanese technological excellence with India's industrial potential — machine tools, mechatronics, material handling, semiconductors and sustainable innovation.",
  icons: { icon: "/media/logo-mark.png" },
};

export const viewport: Viewport = { themeColor: "#0b0f17" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Preloader />
        <Motion />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
