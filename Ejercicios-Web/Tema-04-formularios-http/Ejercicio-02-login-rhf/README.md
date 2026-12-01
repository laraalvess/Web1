# Ejercicio 02 · Login con React Hook Form (sin Zod)

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`.

## Enunciado

> **2. Login con React Hook Form (sin Zod).** Monta un formulario de login con `email` y `password` usando solo `register` y las reglas básicas (`required`, `minLength`, `pattern` para el email). Muestra los errores y deshabilita el botón con `isSubmitting`.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

Reglas `required`, `minLength` (8) y `pattern` en `register`. El envío está simulado con un `setTimeout` de 1 s; mientras dura, `isSubmitting` es `true` y el botón queda deshabilitado.
