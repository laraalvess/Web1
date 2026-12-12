"use client"; // Necesita estado (useState), efectos (useEffect) y el evento onChange.

import { useEffect, useState } from "react";
import type { Pelicula } from "@/lib/peliculas";
import PeliculaCard from "./PeliculaCard";

export default function BuscadorPeliculas({ inicial }: { inicial: Pelicula[] }) {
  const [consulta, setConsulta] = useState("");
  const [resultados, setResultados] = useState<Pelicula[]>(inicial);
  const [error, setError] = useState<string | null>(null);

  const buscando = consulta.trim() !== "";
  // Sin texto mostramos la lista que vino del servidor; con texto, lo que devuelve el API.
  const peliculas = buscando ? resultados : inicial;

  useEffect(() => {
    if (!buscando) return;

    // AbortController: si el usuario sigue escribiendo, cancelamos la petición anterior.
    const controlador = new AbortController();
    // Pequeña espera (debounce) para no llamar al API en cada tecla.
    const temporizador = setTimeout(async () => {
      try {
        const res = await fetch(`/api/peliculas?q=${encodeURIComponent(consulta)}`, {
          signal: controlador.signal,
        });
        if (!res.ok) throw new Error(`Error ${res.status}`);
        setResultados(await res.json());
        setError(null);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError("No se pudo buscar. Inténtalo de nuevo.");
      }
    }, 250);

    return () => {
      clearTimeout(temporizador);
      controlador.abort();
    };
  }, [consulta, buscando]);

  return (
    <div>
      <input
        className="buscador"
        type="search"
        placeholder="Busca por título, director o género (p. ej. animación)"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
        aria-label="Buscar películas"
      />
      <p className="dato" aria-live="polite">
        {peliculas.length === 1 ? "1 película" : `${peliculas.length} películas`}
      </p>
      {buscando && error && <p className="aviso error">{error}</p>}
      {!(buscando && error) && peliculas.length === 0 && (
        <p className="aviso">Ninguna película coincide con «{consulta}».</p>
      )}
      <div className="rejilla">
        {peliculas.map((p) => (
          <PeliculaCard key={p.slug} peli={p} />
        ))}
      </div>
    </div>
  );
}
