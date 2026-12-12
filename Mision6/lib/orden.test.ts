import { describe, it, expect } from "vitest";
import { ordenarPeliculas } from "./orden";
import type { Pelicula } from "./peliculas";

const lista: Pelicula[] = [
  { slug: "a", titulo: "El viaje de Chihiro", anio: 2001, director: "Hayao Miyazaki", genero: "Animación", sinopsis: "", likes: 3 },
  { slug: "b", titulo: "Interstellar", anio: 2014, director: "Christopher Nolan", genero: "Ciencia ficción", sinopsis: "", likes: 9 },
  { slug: "c", titulo: "Ágata", anio: 1990, director: "X", genero: "Drama", sinopsis: "", likes: 5 },
];

describe("ordenarPeliculas", () => {
  it("por likes: la que más tiene va primero", () => {
    expect(ordenarPeliculas(lista, "likes").map((p) => p.slug)).toEqual(["b", "c", "a"]);
  });

  it("por recientes: la de año más alto va primero", () => {
    expect(ordenarPeliculas(lista, "recientes").map((p) => p.slug)).toEqual(["b", "a", "c"]);
  });

  it("por título: orden alfabético en español (la tilde de Ágata no la manda al final)", () => {
    expect(ordenarPeliculas(lista, "titulo").map((p) => p.slug)).toEqual(["c", "a", "b"]);
  });

  it("no modifica la lista original", () => {
    ordenarPeliculas(lista, "likes");
    expect(lista.map((p) => p.slug)).toEqual(["a", "b", "c"]);
  });
});
