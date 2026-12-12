import { describe, it, expect } from "vitest";
import { filtrarPeliculas, normalizar, type Pelicula } from "./peliculas";

// Datos de prueba propios: el test no depende de la "base de datos" real.
const lista: Pelicula[] = [
  { slug: "a", titulo: "El viaje de Chihiro", anio: 2001, director: "Hayao Miyazaki", genero: "Animación", sinopsis: "", likes: 0 },
  { slug: "b", titulo: "Interstellar", anio: 2014, director: "Christopher Nolan", genero: "Ciencia ficción", sinopsis: "", likes: 0 },
];

describe("normalizar", () => {
  it("quita tildes, mayúsculas y espacios de los lados", () => {
    expect(normalizar("  ANIMACIÓN  ")).toBe("animacion");
  });
});

describe("filtrarPeliculas", () => {
  it("sin consulta (null o vacía) devuelve la lista completa", () => {
    expect(filtrarPeliculas(lista, null)).toHaveLength(2);
    expect(filtrarPeliculas(lista, "   ")).toHaveLength(2);
  });

  it("encuentra por género aunque se escriba sin tilde y en mayúsculas", () => {
    expect(filtrarPeliculas(lista, "ANIMACION").map((p) => p.slug)).toEqual(["a"]);
  });

  it("busca también por director, no solo por título", () => {
    expect(filtrarPeliculas(lista, "nolan").map((p) => p.slug)).toEqual(["b"]);
  });

  it("devuelve una lista vacía si nada coincide", () => {
    expect(filtrarPeliculas(lista, "terror")).toEqual([]);
  });
});
