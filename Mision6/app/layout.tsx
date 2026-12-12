import type { Metadata } from "next";
import Link from "next/link";
import BotonTema from "@/components/BotonTema";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CineClub", template: "%s · CineClub" },
  description: "Catálogo de películas con buscador y likes, hecho con Next.js 16.",
};

// Layout raíz: envuelve TODAS las páginas (cabecera + pie).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>
        <header className="cabecera">
          <Link href="/" className="logo">
            🎬 CineClub
          </Link>
          <nav>
            <Link href="/">Inicio</Link>
            <Link href="/peliculas">Películas</Link>
            <BotonTema />
          </nav>
        </header>
        <main className="contenedor">{children}</main>
        <footer className="pie">M6 · Boss Final · Next.js 16 · U-Tad · Lara Alves</footer>
      </body>
    </html>
  );
}
