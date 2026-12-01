# Ejercicio 03 · Tarjeta de producto

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Maqueta una tarjeta con imagen, título, descripción y precio, usando `rounded-xl`, `shadow-md`, `overflow-hidden` y `object-cover`. Añade un efecto `hover:shadow-2xl` con `transition`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/components/TarjetaProducto.jsx`: la tarjeta (`rounded-xl`, `shadow-md`, `overflow-hidden`, imagen con `object-cover` y `hover:shadow-2xl` con `transition`). Incluye etiqueta «Nuevo», botón de favorito y botón «Añadir».
- `src/components/Boton.jsx` y `src/components/BotonIcono.jsx`: botones que usa la tarjeta (con `cn()` de `src/lib/cn.js`, por eso el proyecto depende de `clsx` y `tailwind-merge`).
- `src/data/productos.js`: datos del producto de ejemplo (foto aleatoria de picsum, tratada como decorativa).
- Los tonos de la tarjeta son ya los corregidos en la auditoría del ejercicio 9 (contraste AA en claro y oscuro).
- El modo oscuro sigue la preferencia del sistema (variante `dark:` por defecto de Tailwind).
