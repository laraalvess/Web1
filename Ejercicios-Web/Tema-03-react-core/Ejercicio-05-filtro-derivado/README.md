# Ejercicio 05 · Filtro derivado (sin estado redundante)

**Alumna:** Lara Alves

Tema 03 · React core

## Enunciado

> **5. Filtro derivado (sin estado redundante).** Partiendo del ejercicio 4, añade un campo de búsqueda. La lista filtrada no debe guardarse en estado: calcúlala durante el render a partir del texto de búsqueda y el array de tareas.

## Cómo ejecutarlo

Requiere Node.js. Desde esta carpeta:

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente http://localhost:5173).

Otros scripts: `npm run build` (compilación de producción), `npm run preview` (sirve la compilación) y `npm run lint` (Oxlint).

## Dónde está la solución

El código está en `src/App.jsx`.

## Notas

El proyecto es autónomo: incluye la lista de tareas completa del ejercicio 4 (añadir, marcar como hecha y borrar) más el campo de búsqueda.

La lista filtrada no está en el estado: `tareasFiltradas` se calcula en cada render a partir de `tareas` y `busqueda`, así nunca puede quedar desincronizada (si estuviera en estado habría que actualizarla a mano al añadir, borrar o marcar tareas).
