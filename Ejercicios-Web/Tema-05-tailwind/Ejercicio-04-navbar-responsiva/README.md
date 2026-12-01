# Ejercicio 04 · Navbar responsiva

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Construye una barra de navegación con flexbox que muestre el logo a la izquierda y los enlaces a la derecha (`justify-between`). En móvil oculta los enlaces (`hidden`) y muéstralos a partir de `md:` (`md:flex`).

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/App.jsx`: `<nav>` con `flex items-center justify-between`: logo a la izquierda y enlaces a la derecha.
- Los enlaces llevan `hidden md:flex`: ocultos en móvil y en fila a partir de `md:`.
- Por debajo de `md:` aparece un botón de menú (`md:hidden`) que despliega los enlaces; usa `aria-expanded` y `aria-controls`.
- `src/components/BotonIcono.jsx`: botón de solo icono con texto `sr-only` (usa `cn()` de `src/lib/cn.js`).
- `src/components/Iconos.jsx`: iconos SVG de menú y cerrar.
