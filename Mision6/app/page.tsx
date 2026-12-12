import Link from "next/link";
import { getPeliculas } from "@/lib/peliculas";

// Server Component (por defecto): lee los datos directamente en el servidor.
export default async function Home() {
  const peliculas = await getPeliculas();

  return (
    <section className="hero">
      <h1>CineClub</h1>
      <p>Un catálogo de películas: búscalas, mira de qué van y dales like.</p>
      <p className="dato">
        Hay <strong>{peliculas.length}</strong> películas en el catálogo.
      </p>
      <Link href="/peliculas" className="boton">
        Ver las películas →
      </Link>
    </section>
  );
}
