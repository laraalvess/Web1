import { NextResponse } from "next/server";
import { getPeliculas } from "@/lib/peliculas";

// GET /api/peliculas?q=texto  ->  200 con la lista (filtrada si hay ?q=)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  const peliculas = await getPeliculas(q);
  return NextResponse.json(peliculas, { status: 200 });
}
