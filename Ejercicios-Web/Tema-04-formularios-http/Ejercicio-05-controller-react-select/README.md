# Ejercicio 05 · Controller con un componente de terceros

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`, `react-select`.

## Enunciado

> **5. Controller con un componente de terceros.** Instala una librería de UI (por ejemplo `react-select`) e integra su `Select` en un formulario RHF usando `Controller`, con la regla de que es obligatorio elegir una opción.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

`react-select` es un componente controlado (`value`/`onChange`), así que no admite `register`: se conecta a RHF con `Controller` y la regla `required`. El valor guardado es el objeto opción completo (`{ value, label }`).
