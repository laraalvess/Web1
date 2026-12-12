import { NextResponse } from "next/server";
import { votarPelicula } from "@/lib/peliculas";
import { validarVoto } from "@/lib/validacion";

// POST /api/peliculas/:slug/votos   body: { "voto": 1 } o { "voto": -1 }
//   201 -> voto registrado (devuelve el total de likes)
//   400 -> el cuerpo no es JSON o el voto no es válido
//   404 -> la película no existe
export async function POST(request: Request, ctx: RouteContext<"/api/peliculas/[slug]/votos">) {
  const { slug } = await ctx.params;

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo no es JSON válido" }, { status: 400 });
  }

  const resultado = validarVoto(cuerpo);
  if (!resultado.ok) {
    return NextResponse.json({ error: resultado.error }, { status: 400 });
  }

  const peli = await votarPelicula(slug, resultado.voto);
  if (!peli) {
    return NextResponse.json({ error: `No existe la película '${slug}'` }, { status: 404 });
  }

  return NextResponse.json({ slug: peli.slug, likes: peli.likes }, { status: 201 });
}
