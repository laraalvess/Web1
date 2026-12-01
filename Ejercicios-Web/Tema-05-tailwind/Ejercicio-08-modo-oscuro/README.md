# Ejercicio 08 · Modo oscuro

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Añade un botón que alterne la clase `dark` en `<html>` y estiliza una sección con pares de utilidades `bg-white dark:bg-gray-900` y `text-gray-900 dark:text-gray-100`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/index.css`: `@custom-variant dark (&:where(.dark, .dark *));` para que `dark:` dependa de la clase `dark` y no de la preferencia del sistema.
- `src/hooks/useModoOscuro.js`: hace `document.documentElement.classList.toggle('dark')` y observa la clase de `<html>`.
- `src/main.jsx`: arranca en oscuro si el sistema lo prefiere.
- `src/App.jsx`: sección con `bg-white dark:bg-gray-900` y `text-gray-900 dark:text-gray-100`, y el botón que alterna el modo.
- `src/components/Boton.jsx`: el botón (usa `cn()` de `src/lib/cn.js`).
