# Ejercicio 06 · Efecto group

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Diseña una tarjeta enlazada en la que, al pasar el ratón por toda la tarjeta (`group`), el título cambie de color y aparezca una flecha (`group-hover:translate-x-1`).

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/App.jsx`: el enlace lleva `group`; el título usa `group-hover:text-indigo-700` y la flecha `group-hover:translate-x-1`.
- También responde al teclado con `group-focus-visible:` y muestra un anillo `focus-visible:ring-2`.
- `src/components/Iconos.jsx`: icono de flecha (SVG decorativo con `aria-hidden`).
