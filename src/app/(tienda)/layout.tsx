import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { StoreFooter } from "@/components/tienda/StoreFooter";
import { StoreHeader } from "@/components/tienda/StoreHeader";
import { STORE_NAME } from "@/lib/catalog";
import "../globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: `${STORE_NAME} — Plantillas web listas para tus clientes`,
    template: `%s · ${STORE_NAME}`,
  },
  description:
    "Plantillas de dashboards, tiendas online y landings en HTML, CSS y JavaScript. Pago único, actualizaciones gratis y licencia para proyectos ilimitados.",
  icons: { icon: "/seo/andamio.svg" },
};

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`tienda ${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-body text-foreground">
        <StoreHeader />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </body>
    </html>
  );
}
