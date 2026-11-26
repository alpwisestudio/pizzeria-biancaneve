import type { Metadata, Viewport } from "next";
import { Bowlby_One, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import { RevealObserver } from "./reveal";
import "./globals.css";

// Titoli grossi e tondi come l'insegna di sera, testo leggibile al telefono
const bowlby = Bowlby_One({ variable: "--font-bowlby", subsets: ["latin"], weight: "400" });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pizzeria Biancaneve · Pizza d'asporto in via Piave 1, Gallarate",
  description:
    "Pizza d'asporto con impasto leggero e forno a legna in via Piave 1 a Gallarate. Aperto tutti i giorni 11–15 e 17:30–23. Chiama lo 0331 485 913 e dici il numero della pizza.",
  // Anteprima per il titolare: non deve finire nei motori di ricerca.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#15203A",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" suppressHydrationWarning className={`${bowlby.variable} ${hanken.variable} antialiased`}>
      <body>
        {/* Le animazioni allo scroll partono solo se il JS è attivo */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
