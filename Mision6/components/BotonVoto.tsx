"use client"; // Tiene estado y onClick: tiene que ejecutarse en el navegador.

import { useState } from "react";

type Props = { slug: string; likesIniciales: number };

export default function BotonVoto({ slug, likesIniciales }: Props) {
  const [likes, setLikes] = useState(likesIniciales);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function votar(voto: 1 | -1) {
    setEnviando(true);
    setError(null);
    try {
      const res = await fetch(`/api/peliculas/${slug}/votos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voto }),
      });
      const datos = await res.json();
      if (!res.ok) throw new Error(datos.error ?? `Error ${res.status}`);
      setLikes(datos.likes); // usamos el total que devuelve el servidor
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="votos">
      <p>
        Likes del público: <strong data-testid="likes">{likes}</strong>
      </p>
      <button className="boton" onClick={() => votar(1)} disabled={enviando}>
        👍 Me gusta
      </button>
      <button className="boton secundario" onClick={() => votar(-1)} disabled={enviando}>
        👎 No me gusta
      </button>
      {error && (
        <p className="aviso error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
