# Ejercicio 07 · fetch a mano

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react` y `react-dom`.

## Enunciado

> **7. fetch a mano.** Escribe una función de servicio `obtenerPosts()` que haga `GET` a `https://jsonplaceholder.typicode.com/posts`, compruebe `response.ok`, parsee el JSON y lo devuelva. Consúmela desde un `useEffect` gestionando los estados `cargando`, `error` y `datos`. Anota qué partes te resultan repetitivas.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

- `src/services/posts.js`: `obtenerPosts()` con comprobación de `response.ok`.
- `src/App.jsx`: `useEffect` con `AbortController` y los tres estados.

## Partes repetitivas

Lo que habría que copiar en cada componente que pida datos:

1. Los tres `useState` (cargando / error / datos) y resetearlos en cada petición.
2. El `AbortController` + cleanup para no actualizar estado de una petición obsoleta (y que StrictMode, que monta dos veces, no dispare dos actualizaciones).
3. El `try/catch/finally` distinguiendo el `AbortError` de los errores de verdad.
4. No hay caché: cada vez que el componente se monta, vuelve a pedirlo todo.
5. Nada de reintentos, ni de refrescar al volver a la pestaña, ni de compartir datos con otros componentes que pidan lo mismo.
