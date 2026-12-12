import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPeliculaBySlug } from "@/lib/peliculas";
import BotonVoto from "@/components/BotonVoto";

// Título de la pestaña según la película.
export async function generateMetadata({ params }: PageProps<"/peliculas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const peli = await getPeliculaBySlug(slug);
  return { title: peli ? peli.titulo : "Película no encontrada" };
}

// Ruta dinámica: /peliculas/coco, /peliculas/interstellar...
export default async function PeliculaPage({ params }: PageProps<"/peliculas/[slug]">) {
  const { slug } = await params; // en Next 16 params es una Promesa
  const peli = await getPeliculaBySlug(slug);

  if (!peli) notFound(); // muestra app/peliculas/[slug]/not-found.tsx

  return (
    <article className="detalle">
      <span className="etiqueta">{peli.genero}</span>
      <h1>{peli.titulo}</h1>
      <p className="subtitulo">
        {peli.anio} · Dirigida por {peli.director}
      </p>
      <p>{peli.sinopsis}</p>

      {/* Única parte interactiva de la página → Client Component */}
      <BotonVoto slug={peli.slug} likesIniciales={peli.likes} />

      <Link href="/peliculas">← Volver a las películas</Link>
    </article>
  );
}
