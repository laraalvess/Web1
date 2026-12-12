// Valida el cuerpo que llega al POST /api/peliculas/[slug]/votos.
// Devuelve el voto si es válido, o un mensaje de error si no lo es.

export type ResultadoVoto =
  | { ok: true; voto: 1 | -1 }
  | { ok: false; error: string };

export function validarVoto(cuerpo: unknown): ResultadoVoto {
  if (typeof cuerpo !== "object" || cuerpo === null) {
    return { ok: false, error: "El cuerpo debe ser un objeto JSON" };
  }
  const voto = (cuerpo as { voto?: unknown }).voto;
  if (voto !== 1 && voto !== -1) {
    return { ok: false, error: "El campo 'voto' debe ser 1 o -1" };
  }
  return { ok: true, voto };
}
