import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ContactAndFooter from "@/components/ContactAndFooter";

// Police moderne pour le texte courant et les éléments UI
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Police d'exception pour donner un aspect institutionnel et de luxe aux grands titres
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "World Changers & Co Sarl | Excellence & Placement Domestique",
  description: "Leader à Douala Bepanda dans la formation et le placement de personnel domestique qualifié, import/export et commerce général.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-light text-brand-dark">
        {/* Intégration globale du Header sur toutes les pages */}
        <Header />
        
        {/* Contenu principal de l'application */}
        <main className="flex-grow">
          {children}
        </main>

        <ContactAndFooter />
      </body>
    </html>
  );
}