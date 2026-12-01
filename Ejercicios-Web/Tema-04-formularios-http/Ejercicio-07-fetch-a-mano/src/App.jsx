// Ejercicio 07 · fetch a mano
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useEffect, useState } from "react";
import { obtenerPosts } from "./services/posts";

// Ejercicio 7: fetch "a mano" con useEffect y tres estados.
//
// Partes repetitivas (las que tendría que copiar en cada componente que pida datos):
//  1. Los tres useState (cargando / error / datos) y resetearlos en cada petición.
//  2. El AbortController + cleanup para no actualizar estado de una petición obsoleta
//     (y que StrictMode, que monta dos veces, no dispare dos actualizaciones).
//  3. El try/catch/finally distinguiendo el AbortError de los errores de verdad.
//  4. No hay caché: cada vez que el componente se monta, vuelve a pedirlo todo.
//  5. Nada de reintentos, ni de refrescar al volver a la pestaña, ni de compartir datos
//     con otros componentes que pidan lo mismo.
function App() {
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      try {
        const posts = await obtenerPosts({ signal: controlador.signal });
        setDatos(posts);
      } catch (e) {
        if (e.name !== "AbortError") setError(e);
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    }

    cargar();
    return () => controlador.abort(); // cancela la petición si el componente se desmonta
  }, []);

  return (
    <section>
      <h1>fetch a mano con useEffect</h1>
      {cargando && <p>Cargando posts…</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {!cargando && !error && (
        <>
          <p>{datos.length} posts cargados. Primeros 5:</p>
          <ul>
            {datos.slice(0, 5).map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default App;
