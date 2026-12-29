import type { Metadata, Viewport } from "next";
import { Figtree, Saira_Extra_Condensed } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const titulo = Saira_Extra_Condensed({
  subsets: ["latin"],
  weight: "600",
  variable: "--fonte-titulo",
});

const texto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  title: "Sabor e Mar | Frutos do mar na Armação, Florianópolis",
  description:
    "Restaurante de frutos do mar na praia da Armação, sul de Florianópolis. Almoço de quarta a domingo, das 11h30 às 16h30.",
};

export const viewport: Viewport = { themeColor: "#041a1c" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
