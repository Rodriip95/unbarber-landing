import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { config } from "@/lib/config";

// Fuentes servidas desde el propio sitio (paquetes @fontsource): el build no depende de
// Google Fonts (en CI fallaba next/font/google) y el navegador no hace pedidos a terceros.
// DM Serif Text solo existe en peso 400 (regular e itálica): los "semibold/bold" del diseño
// se logran con el tamaño y el contraste, no con font-weight (evita negritas sintéticas).
const dmSerif = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/dm-serif-text/files/dm-serif-text-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/dm-serif-text/files/dm-serif-text-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});
const spaceGrotesk = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2",
      weight: "500",
    },
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2",
      weight: "700",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: "Unbarber · Tu barbero a la vuelta de la esquina",
  description:
    "Unbarber conecta barberos con vecinos que buscan un corte. Cortate hoy o sacá turno desde el celu.",
  openGraph: { siteName: "Unbarber", locale: "es_AR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${dmSerif.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen">
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
