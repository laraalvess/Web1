import Link from "next/link";

export default function PeliculaNoEncontrada() {
  return (
    <div className="aviso">
      <h1>Esta película no está en el catálogo</h1>
      <p>Puede que el nombre esté mal escrito o que todavía no la hayamos añadido.</p>
      <Link href="/peliculas">← Volver a las películas</Link>
    </div>
  );
}
