import Link from "next/link";
import { getPeliculas } from "@/lib/peliculas";
import { ordenarPeliculas } from "@/lib/orden";
import PeliculaCard from "@/components/PeliculaCard";

// Server Component (por defecto): lee los datos directamente en el servidor.
export default async function Home() {
  const peliculas = await getPeliculas();
  // Las 3 de estreno más reciente (el año no cambia, así que se puede generar en el build).
  const recientes = ordenarPeliculas(peliculas, "recientes").slice(0, 3);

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

      <h2 className="subtitulo-seccion">Las más recientes</h2>
      <div className="rejilla">
        {recientes.map((p) => (
          <PeliculaCard key={p.slug} peli={p} />
        ))}
      </div>
    </section>
  );
}
