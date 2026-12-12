import Link from "next/link";
import type { Pelicula } from "@/lib/peliculas";

// Componente sin 'use client': no tiene estado ni eventos.
// Funciona tanto dentro de un Server Component como de un Client Component.
export default function PeliculaCard({ peli }: { peli: Pelicula }) {
  return (
    <Link href={`/peliculas/${peli.slug}`} className="tarjeta">
      <span className="etiqueta">{peli.genero}</span>
      <h2>{peli.titulo}</h2>
      <p>
        {peli.anio} · {peli.director}
      </p>
    </Link>
  );
}
