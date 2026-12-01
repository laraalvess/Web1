// Ejercicio 08 · Migración a TanStack Query
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useQuery } from "@tanstack/react-query";
import { obtenerPosts } from "./services/posts";

// Ejercicio 8: el ejercicio 7 migrado a TanStack Query.
// El QueryClientProvider está configurado en main.jsx.
// Comparado con el 7: desaparecen los useState, el useEffect, el AbortController
// (TanStack Query pasa su propio signal a la queryFn) y el try/catch.
// A cambio ganamos caché, reintentos y refresco automático.

function ListaPosts() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: obtenerPosts,
  });

  if (isPending) return <p>Cargando posts…</p>;
  if (isError) return <p className="error">Error: {error.message}</p>;

  return (
    <ul>
      {data.slice(0, 5).map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

// Segundo componente con la MISMA queryKey: TanStack Query deduplica.
// Si ambos se montan a la vez solo sale una petición GET /posts (compruébalo en la
// pestaña Red de DevTools) y los dos leen los datos de la misma entrada de caché.
function ContadorPosts() {
  const { data, isPending } = useQuery({
    queryKey: ["posts"],
    queryFn: obtenerPosts,
  });

  return <p>Total de posts: {isPending ? "…" : data?.length ?? 0}</p>;
}

function App() {
  return (
    <section>
      <h1>Migración a TanStack Query</h1>
      <ContadorPosts />
      <ListaPosts />
    </section>
  );
}

export default App;
