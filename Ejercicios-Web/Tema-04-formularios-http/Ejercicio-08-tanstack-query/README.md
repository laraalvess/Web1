# Ejercicio 08 · Migración a TanStack Query

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `@tanstack/react-query`.

## Enunciado

> **8. Migración a TanStack Query.** Reescribe el ejercicio 7 con `useQuery`. Configura el `QueryClientProvider`. Compara la cantidad de código y los estados (`isPending`, `isError`, `data`). Añade un segundo componente que pida la misma `queryKey` y observa en las herramientas de red que no se hace una segunda petición (dedupe).

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

- `src/main.jsx`: crea el `QueryClient` y envuelve la app en `QueryClientProvider`.
- `src/App.jsx`: `ListaPosts` y `ContadorPosts` usan la misma `queryKey: ["posts"]`.
- `src/services/posts.js`: el mismo `obtenerPosts()` del ejercicio 7 (copiado para que el proyecto sea autónomo).

Comparado con el ejercicio 7 desaparecen los `useState`, el `useEffect`, el `AbortController` (TanStack Query pasa su propio `signal` a la `queryFn`) y el `try/catch`. A cambio se gana caché, reintentos y refresco automático.

## Nota sobre el dedupe

Abre DevTools → pestaña **Red**, filtra por `posts` y recarga: aunque dos componentes piden `["posts"]` a la vez, solo sale **una** petición `GET /posts` y ambos leen la misma entrada de caché. En desarrollo, `StrictMode` monta dos veces los componentes, pero TanStack Query también deduplica ese segundo montaje.
