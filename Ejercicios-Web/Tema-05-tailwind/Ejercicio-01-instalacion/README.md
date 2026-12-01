# Ejercicio 01 · Instalación

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Crea un proyecto React con Vite, instala Tailwind v4 con `@tailwindcss/vite` y verifica que funciona: aplica `bg-slate-100` al `<body>` y un título `text-3xl font-bold text-center`. Comprueba que no existe `tailwind.config.js`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `vite.config.js`: Tailwind v4 se integra con el plugin `@tailwindcss/vite`.
- `src/index.css`: una sola línea, `@import 'tailwindcss';`.
- `index.html`: el `<body>` lleva `bg-slate-100`.
- `src/App.jsx`: título con `text-3xl font-bold text-center`.
- No existe `tailwind.config.js`: en la v4 la configuración se hace en CSS.
