# Ejercicio 05 · Grid de tarjetas

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Crea una cuadrícula que muestre 1 columna en móvil, 2 en tablet (`md:`) y 4 en escritorio (`lg:`), con `gap-6`. Renderiza las tarjetas con `.map()` sobre un array.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/App.jsx`: `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4` y las tarjetas se renderizan con `productos.map()`.
- `src/data/productos.js`: array de 8 productos de ejemplo.
- `src/components/TarjetaProducto.jsx`: la tarjeta del ejercicio 3 (con `Boton`, `BotonIcono` y `cn()`).
