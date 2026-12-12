import Link from "next/link";

// 404 general de toda la app (cualquier URL que no exista).
export default function NoEncontrado() {
  return (
    <div className="aviso">
      <h1>404 · Esta escena no existe</h1>
      <Link href="/">Volver al inicio</Link>
    </div>
  );
}
