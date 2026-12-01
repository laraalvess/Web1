# Ejercicio 10 · Botón reutilizable con clsx + tailwind-merge

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Crea un componente `<Boton>` con una prop `variante` (`primario` / `secundario` / `peligro`) y una prop `className` que permita sobrescribir estilos sin conflictos, usando un helper `cn()`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/lib/cn.js`: helper `cn()` = `clsx` (clases condicionales) + `tailwind-merge` (resuelve conflictos: gana la última clase).
- `src/components/Boton.jsx`: prop `variante` (`primario`, `secundario`, `peligro`) y prop `className`, que va al final de `cn()` para poder sobrescribir.
- `src/App.jsx`: las tres variantes, el estado deshabilitado, ejemplos de sobrescritura (`rounded-full px-8`, `w-full sm:w-auto`…) y una demostración en vivo del resultado de `cn()`.
