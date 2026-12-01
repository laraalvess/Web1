# Ejercicio 09 · Validar respuesta con Zod

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `@tanstack/react-query`, `zod`.

## Enunciado

> **9. Validar respuesta con Zod.** Define un esquema Zod para un `post` (`id`, `title`, `body`, `userId`) y úsalo con `.parse()` dentro de la `queryFn` del ejercicio 8. Prueba a romper el esquema a propósito (cambia un tipo) y comprueba que la query pasa a `isError`.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

- `src/schemas/post.js`: `esquemaPost`, `esquemaListaPosts` y una versión rota a propósito (`id` como string).
- `src/App.jsx`: la `queryFn` del ejercicio 8 llama a `.parse()`; si lanza, la query pasa a `isError`. El interruptor «Romper el esquema» cambia de esquema (forma parte de la `queryKey`) y muestra el error con `z.prettifyError`.
