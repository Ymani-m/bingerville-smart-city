import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bingerville - Ville Intelligente",
    template: "%s | Bingerville",
  },
  description:
    "Plateforme municipale intelligente de Bingerville, Cote d'Ivoire. Services numeriques, suivi de projets, participation citoyenne et donnees ouvertes.",
  keywords: [
    "Bingerville",
    "Cote d'Ivoire",
    "mairie",
    "smart city",
    "ville intelligente",
    "services municipaux",
  ],
  openGraph: {
    title: "Bingerville - Ville Intelligente",
    description:
      "Plateforme municipale intelligente de Bingerville. Accedez aux services publics numeriques.",
    type: "website",
    locale: "fr_CI",
    siteName: "Mairie de Bingerville",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
