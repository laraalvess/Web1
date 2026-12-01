# Ejercicio 01 · Input controlado básico

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react` y `react-dom`.

## Enunciado

> **1. Input controlado básico.** Crea un componente con un input controlado que muestre en tiempo real, debajo, el número de caracteres escritos y el texto en mayúsculas. (Repaso de controlados.)

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

El `useState` guarda el texto y el input lo lee con `value`/`onChange`. El número de caracteres y las mayúsculas son **valores derivados**: se calculan en el render, no se guardan en otro estado.
