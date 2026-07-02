import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.autoecolemyriam.fr"),
  title: {
    default: "Auto-École Myriam à Agen — Permis B, AAC, Boîte Auto, Code",
    template: "%s | Auto-École Myriam",
  },
  description:
    "Auto-école à Agen face aux lycées Palissy et De Baudre. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Devis et inscription en ligne.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${inter.variable} font-body text-ink bg-surface`}>
        <LocalBusinessSchema />
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
