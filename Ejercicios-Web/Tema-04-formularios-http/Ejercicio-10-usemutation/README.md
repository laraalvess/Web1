# Ejercicio 10 · useMutation + invalidación

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`, `@hookform/resolvers`, `zod`, `@tanstack/react-query`.

## Enunciado

> **10. useMutation + invalidación.** Añade un formulario para crear un post (`POST` a la API de pruebas). Usa `useMutation` y, en `onSuccess`, invalida la query `["posts"]`. Muestra feedback de carga, error y éxito.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

Este proyecto incluye la lista de posts con `useQuery(["posts"])` de los ejercicios 8/9, así que funciona por sí solo. El formulario (RHF + Zod) llama a `crearPost()` con `useMutation`; en `onSuccess` resetea el formulario e invalida `["posts"]`, y la lista se vuelve a pedir (verás «actualizando…»).

JSONPlaceholder no guarda nada: responde al `POST` con el post creado (id 101), pero la lista recargada no lo incluye. Con un API real aparecería solo.
