# Ejercicio 12 · (Integrador) Mini-app CRUD

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`, `@hookform/resolvers`, `zod`, `@tanstack/react-query`.

## Enunciado

> **12. (Integrador) Mini-app CRUD.** Combina todo: una lista de tareas con `useQuery`, un formulario validado con RHF + Zod para crear tareas con `useMutation` (e invalidación), un botón de borrado (`DELETE` con otra mutación) y la URL base leída de una variable de entorno `VITE_API_URL`. Separa la capa de servicios en su propio módulo.

## Cómo ejecutarlo

```bash
npm install
cp .env.example .env   # en Windows: copy .env.example .env (solo si no existe ya)
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Variables de entorno

La URL base del API se lee de `VITE_API_URL`. El proyecto trae `.env.example`:

```
VITE_API_URL=https://jsonplaceholder.typicode.com
```

Cópialo a `.env` antes de arrancar (el `.env` está en `.gitignore`, no se sube al repositorio). Todo lo que empieza por `VITE_` acaba visible en el bundle: nunca metas secretos ahí.

## Solución

- `src/services/tareas.js`: capa de servicios (`obtenerTareas`, `crearTarea`, `borrarTarea`) con la URL base de `import.meta.env.VITE_API_URL` y validación Zod de las respuestas.
- `src/App.jsx`: lista con `useQuery`, alta con RHF + Zod + `useMutation` y borrado con otra mutación.

JSONPlaceholder no guarda los cambios: responde bien al `POST` y al `DELETE`, pero el siguiente `GET` devuelve siempre la lista original. Por eso en `onSuccess` se actualiza la caché a mano con `setQueryData` y se invalida con `refetchType: "none"` (explicado en el código). Con un backend real bastaría con `invalidateQueries`.
