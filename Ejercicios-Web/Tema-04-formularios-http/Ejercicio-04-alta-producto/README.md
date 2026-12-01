# Ejercicio 04 · Campos avanzados y reset

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`.

## Enunciado

> **4. Campos avanzados y reset.** Crea un formulario de "alta de producto" con un `<select>` de categoría, un grupo de checkbox de "etiquetas" (resultado en array) y `defaultValues`. Tras un envío correcto (simulado con `setTimeout`), llama a `reset()` y muestra un mensaje de éxito durante 3 segundos.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

Varios checkboxes registrados con el mismo nombre (`etiquetas`) dan un array. Tras el envío simulado se llama a `reset()` (vuelve a los `defaultValues`) y un `useEffect` oculta el mensaje de éxito a los 3 s, limpiando el temporizador.
