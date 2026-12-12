// Capa de datos: el único sitio que sabe dónde están guardadas las películas.
// Las páginas (Server Components) y el API (Route Handlers) llaman a estas funciones.

export type Pelicula = {
  slug: string; // la parte de la URL: /peliculas/coco
  titulo: string;
  anio: number;
  director: string;
  genero: string;
  sinopsis: string;
  likes: number;
};

// "Base de datos" en memoria. En un proyecto real sería una base de datos de verdad.
const peliculasIniciales: Pelicula[] = [
  {
    slug: "el-viaje-de-chihiro",
    titulo: "El viaje de Chihiro",
    anio: 2001,
    director: "Hayao Miyazaki",
    genero: "Animación",
    sinopsis:
      "Una niña se pierde en un mundo de espíritus y tiene que trabajar en una casa de baños para salvar a sus padres.",
    likes: 12,
  },
  {
    slug: "interstellar",
    titulo: "Interstellar",
    anio: 2014,
    director: "Christopher Nolan",
    genero: "Ciencia ficción",
    sinopsis:
      "Un grupo de astronautas viaja a través de un agujero de gusano para buscar un planeta donde pueda vivir la humanidad.",
    likes: 9,
  },
  {
    slug: "coco",
    titulo: "Coco",
    anio: 2017,
    director: "Lee Unkrich",
    genero: "Animación",
    sinopsis:
      "Un niño que sueña con ser músico acaba en la Tierra de los Muertos el Día de Muertos y descubre la historia de su familia.",
    likes: 10,
  },
  {
    slug: "el-laberinto-del-fauno",
    titulo: "El laberinto del fauno",
    anio: 2006,
    director: "Guillermo del Toro",
    genero: "Fantasía",
    sinopsis:
      "En la España de la posguerra, una niña descubre un laberinto donde un fauno le encarga tres pruebas.",
    likes: 7,
  },
  {
    slug: "titanic",
    titulo: "Titanic",
    anio: 1997,
    director: "James Cameron",
    genero: "Drama",
    sinopsis:
      "Dos jóvenes de clases sociales muy distintas se enamoran a bordo del famoso transatlántico en su primer viaje.",
    likes: 8,
  },
  {
    slug: "barbie",
    titulo: "Barbie",
    anio: 2023,
    director: "Greta Gerwig",
    genero: "Comedia",
    sinopsis:
      "Barbie empieza a tener dudas sobre su vida perfecta y viaja al mundo real para entender qué le está pasando.",
    likes: 6,
  },
  {
    slug: "up",
    titulo: "Up",
    anio: 2009,
    director: "Pete Docter",
    genero: "Animación",
    sinopsis:
      "Un anciano ata miles de globos a su casa para viajar a Sudamérica, sin saber que un niño explorador se ha colado en el porche.",
    likes: 11,
  },
  {
    slug: "la-la-land",
    titulo: "La La Land",
    anio: 2016,
    director: "Damien Chazelle",
    genero: "Musical",
    sinopsis:
      "Una aspirante a actriz y un pianista de jazz se enamoran en Los Ángeles mientras intentan cumplir sus sueños.",
    likes: 7,
  },
];

// Next empaqueta por separado las páginas y el API, así que cada uno tendría
// su propia copia de la lista y los likes no coincidirían. Guardándola en
// globalThis comparten la misma copia mientras el servidor está encendido
// (al reiniciar el servidor, los likes vuelven a los valores iniciales).
const almacen = globalThis as unknown as { peliculas?: Pelicula[] };
almacen.peliculas ??= structuredClone(peliculasIniciales);
const peliculas = almacen.peliculas;

// Normaliza texto para buscar sin importar mayúsculas ni tildes.
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

// Función pura (fácil de testear): filtra por título, director o género.
export function filtrarPeliculas(lista: Pelicula[], consulta: string | null): Pelicula[] {
  const q = normalizar(consulta ?? "");
  if (q === "") return lista;
  return lista.filter(
    (p) =>
      normalizar(p.titulo).includes(q) ||
      normalizar(p.director).includes(q) ||
      normalizar(p.genero).includes(q)
  );
}

// Son async aunque los datos estén en memoria: si mañana se usa una base de
// datos o una API externa, las páginas y el API no tienen que cambiar.
export async function getPeliculas(consulta: string | null = null): Promise<Pelicula[]> {
  return filtrarPeliculas(peliculas, consulta);
}

export async function getPeliculaBySlug(slug: string): Promise<Pelicula | undefined> {
  return peliculas.find((p) => p.slug === slug);
}

// Suma (+1) o resta (-1) un like. Devuelve undefined si la película no existe.
export async function votarPelicula(slug: string, voto: 1 | -1): Promise<Pelicula | undefined> {
  const peli = peliculas.find((p) => p.slug === slug);
  if (!peli) return undefined;
  peli.likes += voto;
  return peli;
}
