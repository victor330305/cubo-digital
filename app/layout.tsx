import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "CUBO - El Tiempo a Tu Manera",
  description: "Una forma más simple e inteligente de organizar tu tiempo. Temporizador digital minimalista de diseño premium.",
  keywords: ["temporizador", "timer", "productividad", "cubo digital", "diseño minimalista"],
  authors: [{ name: "CUBO Digital" }],
  openGraph: {
    title: "CUBO - El Tiempo a Tu Manera",
    description: "Una forma más simple e inteligente de organizar tu tiempo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
