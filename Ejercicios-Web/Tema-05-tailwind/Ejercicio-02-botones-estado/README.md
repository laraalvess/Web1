# Ejercicio 02 · Botones por estado

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Crea un botón que cambie de color con `hover:`, muestre un anillo de foco con `focus:ring`, se reduzca ligeramente con `active:scale-95` y aparezca atenuado y sin cursor cuando esté `disabled:`.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
```

## Qué hay en este ejercicio

- `src/App.jsx`: dos botones (activo y deshabilitado) que comparten las clases de `clasesBoton`.
- `enabled:hover:bg-blue-700` cambia el color al pasar el ratón; `focus:ring-2` (con `focus:ring-offset-2`) dibuja el anillo de foco; `enabled:active:scale-95` lo encoge al pulsar.
- `disabled:opacity-50 disabled:cursor-not-allowed` atenúa el botón deshabilitado y quita el cursor de mano. Se usa `enabled:` en hover y active para que el deshabilitado no reaccione.
- `src/components/CabeceraEjercicio.jsx`: título y descripción de la página.
