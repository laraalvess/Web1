// Capa de servicios de posts: el componente no sabe nada de URLs, cabeceras ni response.ok.
const URL_POSTS = "https://jsonplaceholder.typicode.com/posts";

// Recibe opcionalmente un AbortSignal. Así sirve tanto para un useEffect con
// AbortController como directamente de queryFn (TanStack Query le pasa { signal, ... }).
export async function obtenerPosts({ signal } = {}) {
  const respuesta = await fetch(URL_POSTS, { signal });
  // fetch solo rechaza por fallos de red: un 404 o un 500 hay que comprobarlos a mano.
  if (!respuesta.ok) {
    throw new Error(`No se pudieron cargar los posts (HTTP ${respuesta.status})`);
  }
  return respuesta.json();
}

export async function crearPost(datos) {
  const respuesta = await fetch(URL_POSTS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  if (!respuesta.ok) {
    throw new Error(`No se pudo crear el post (HTTP ${respuesta.status})`);
  }
  return respuesta.json();
}
