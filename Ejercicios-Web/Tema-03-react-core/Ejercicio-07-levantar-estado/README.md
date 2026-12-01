# Ejercicio 07 · Levantar el estado

**Alumna:** Lara Alves

Tema 03 · React core

## Enunciado

> **7. Levantar el estado.** Crea dos componentes hermanos: uno con un campo de texto y otro que muestre en mayúsculas lo que se escriba. Levanta el estado al padre común y pásalo por props en ambos sentidos.

## Cómo ejecutarlo

Requiere Node.js. Desde esta carpeta:

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente http://localhost:5173).

Otros scripts: `npm run build` (compilación de producción), `npm run preview` (sirve la compilación) y `npm run lint` (Oxlint).

## Dónde está la solución

El código está en `src/App.jsx` (y los subcomponentes en `src/`).

## Notas

- `src/Entrada.jsx`: hermano con el campo de texto. Es un componente controlado: recibe el valor (padre → hijo) y avisa de los cambios con el callback `onCambio` (hijo → padre).
- `src/Mayusculas.jsx`: hermano que solo lee el valor y lo muestra en mayúsculas.
- `src/App.jsx`: padre común. Guarda el estado `texto` (única fuente de verdad) y se lo pasa a ambos.
