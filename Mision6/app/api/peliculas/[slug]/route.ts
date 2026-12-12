import { NextResponse } from "next/server";
import { getPeliculaBySlug } from "@/lib/peliculas";

// GET /api/peliculas/:slug  ->  200 con la película, o 404 si no existe
export async function GET(_request: Request, ctx: RouteContext<"/api/peliculas/[slug]">) {
  const { slug } = await ctx.params; // en Next 16 params es una Promesa
  const peli = await getPeliculaBySlug(slug);
  if (!peli) {
    return NextResponse.json({ error: `No existe la película '${slug}'` }, { status: 404 });
  }
  return NextResponse.json(peli, { status: 200 });
}
