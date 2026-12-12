"use client"; // Los error boundaries TIENEN que ser Client Components

import { useEffect } from "react";

// Se muestra si algo lanza un error al renderizar /peliculas o /peliculas/[slug].
export default function ErrorPeliculas({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="aviso error">
      <h1>Se ha cortado la proyección 🎞️</h1>
      <p>Algo ha fallado al cargar las películas.</p>
      <button className="boton" onClick={() => retry()}>
        Reintentar
      </button>
    </div>
  );
}
