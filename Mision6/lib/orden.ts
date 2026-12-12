import type { Pelicula } from "./peliculas";

// Va en un archivo aparte a propósito: el buscador (Client Component) lo importa,
// y así al navegador solo le llega esta función y no la "base de datos" de peliculas.ts.

export type Orden = "likes" | "recientes" | "titulo";

// Función pura: devuelve una COPIA ordenada (no modifica la lista original).
export function ordenarPeliculas(lista: Pelicula[], orden: Orden): Pelicula[] {
  const copia = [...lista];
  if (orden === "likes") return copia.sort((a, b) => b.likes - a.likes);
  if (orden === "recientes") return copia.sort((a, b) => b.anio - a.anio);
  return copia.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
}
