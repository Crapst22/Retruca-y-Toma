import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Retruca y Toma — Anotador de Truco",
  description:
    "Anotador de truco argentino con fósforos y un mazo de 40 prendas para la previa. Tanteador, cartas y tragos en una sola mesa.",
  applicationName: "Retruca y Toma",
  keywords: [
    "truco",
    "anotador",
    "truco argentino",
    "retruca y toma",
    "previa",
    "fósforos",
  ],
  authors: [{ name: "Retruca y Toma" }],
  appleWebApp: {
    capable: true,
    title: "Retruca y Toma",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Retruca y Toma — Anotador de Truco",
    description:
      "Tanteador de truco con fósforos y mazo de 40 prendas. Ideal para la previa.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#113b27",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body
        className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} h-full overflow-hidden font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
