# Ejercicio 11 · Mini dashboard (reto)

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Combina todo: una cabecera fija (`sticky top-0`), una rejilla de tarjetas de estadísticas responsiva, soporte de modo oscuro y componentes reutilizables. Ordena las clases con `prettier-plugin-tailwindcss`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
npm run format     # prettier + prettier-plugin-tailwindcss
```

## Qué hay en este ejercicio

- Cabecera fija con `sticky top-0` (y `backdrop-blur`).
- Rejilla de estadísticas responsiva: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`.
- Modo oscuro por clase (`@custom-variant dark` en `src/index.css`) con botón de tema (`src/components/BotonTema.jsx` + `src/hooks/useModoOscuro.js`).
- Componentes reutilizables en `src/components/`: `Boton`, `BotonIcono`, `BotonTema`, `TarjetaEstadistica` e `Iconos`; helper `cn()` en `src/lib/cn.js`.
- Los estados de los pedidos y las variaciones se leen en el texto (signo y flecha); el color solo acompaña.

### Orden de clases con Prettier

`.prettierrc` activa `prettier-plugin-tailwindcss`, que ordena las clases según el orden oficial de Tailwind. Lee los tokens de `src/index.css` (`tailwindStylesheet`) y también ordena las clases dentro de `cn()` y `clsx()` (`tailwindFunctions`).

```bash
npm run format   # prettier --write src
```
