// Se muestra al entrar en una película mientras el servidor la prepara.
// Además crea un <Suspense> alrededor de la página: así leer `params`
// (que cambia en cada URL) no bloquea la navegación.
export default function CargandoPelicula() {
  return <p className="aviso">Cargando película…</p>;
}
