// Ejercicio 09 · Validar respuesta con Zod
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { obtenerPosts } from "./services/posts";
import { esquemaListaPosts, esquemaListaPostsRoto } from "./schemas/post";

// Ejercicio 9: validar la respuesta del API con Zod dentro de la queryFn.
// Si .parse() lanza, useQuery lo captura y la query pasa a isError.
function App() {
  const [romper, setRomper] = useState(false);

  const { data, isPending, isError, error } = useQuery({
    // El interruptor forma parte de la clave: cada variante tiene su propia caché.
    queryKey: ["posts", "validados", { romper }],
    queryFn: async ({ signal }) => {
      const datos = await obtenerPosts({ signal });
      const esquema = romper ? esquemaListaPostsRoto : esquemaListaPosts;
      return esquema.parse(datos);
    },
    retry: false, // un error de esquema no se arregla reintentando: lo vemos al instante
  });

  return (
    <section>
      <h1>Validar la respuesta con Zod</h1>
      <label className="en-linea">
        <input
          type="checkbox"
          checked={romper}
          onChange={(e) => setRomper(e.target.checked)}
        />
        Romper el esquema (exigir que <code>id</code> sea string)
      </label>

      {isPending && <p>Cargando y validando…</p>}
      {isError && (
        <div className="error">
          <p>La respuesta no cumple el esquema (isError = true):</p>
          <pre>
            {error instanceof z.ZodError ? z.prettifyError(error) : error.message}
          </pre>
        </div>
      )}
      {data && (
        <p className="ok">
          {data.length} posts validados correctamente. Primero: «{data[0].title}»
        </p>
      )}
    </section>
  );
}

export default App;
