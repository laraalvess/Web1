import type { Metadata } from "next";
import { getPeliculas } from "@/lib/peliculas";
import BuscadorPeliculas from "@/components/BuscadorPeliculas";

export const metadata: Metadata = { title: "Películas" };

// Server Component: carga la lista inicial en el servidor y se la pasa
// al buscador (Client Component), que luego consulta /api/peliculas al escribir.
export default async function PeliculasPage() {
  const peliculas = await getPeliculas();

  return (
    <>
      <h1>Películas</h1>
      <BuscadorPeliculas inicial={peliculas} />
    </>
  );
}
