# Ejercicio 07 · Personalización con @theme

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Define en `@theme` un color de marca, una fuente `--font-display` y un breakpoint `--breakpoint-3xl`. Úsalos en un componente con `bg-marca`, `font-display` y `3xl:text-6xl`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/index.css`: bloque `@theme` con `--color-marca`, `--font-display` y `--breakpoint-3xl` (120rem = 1920 px). Sin `tailwind.config.js`.
- `index.html`: carga la fuente Poppins de Google Fonts.
- `src/App.jsx`: bloque con `bg-marca`, `font-display` y `3xl:text-6xl`. Amplía la ventana por encima de 1920 px para ver el cambio de tamaño.
- Contraste del texto blanco sobre `marca` (#6d28d9): 7.10:1, aprueba AA.
