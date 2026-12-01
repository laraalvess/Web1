# Ejercicio 10 · Refactor anti-efecto (reto)

**Alumna:** Lara Alves

Tema 03 · React core

## Enunciado

> **10. Refactor anti-efecto (reto).** Te damos un componente que usa `useEffect` para calcular un total a partir de una lista de precios y guardarlo en estado. Refactorízalo para eliminar el efecto y el estado redundante, calculando el total directamente durante el render. Justifica el cambio citando la idea de "You Might Not Need an Effect".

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

## Justificación del cambio

En `src/App.jsx` están las dos versiones, una junto a la otra, para poder compararlas (ambas muestran el mismo total):

**Antes (`TotalConEfecto`)**: el total se calcula en un `useEffect` y se guarda en otro estado. Problemas:

1. Estado redundante: `total` se puede deducir de `precios`; son dos fuentes de verdad que hay que mantener sincronizadas a mano.
2. Render de más: al cambiar `precios`, React pinta primero con el total viejo, después corre el efecto, llama a `setTotal` y vuelve a renderizar. Durante un instante la pantalla muestra datos incoherentes.
3. Más código y más fácil equivocarse con las dependencias.

**Después (`TotalDerivado`)**: el total se calcula directamente durante el render.

Según "You Might Not Need an Effect" (react.dev), los efectos sirven para sincronizarse con sistemas **externos** a React (red, temporizadores, el DOM...). Su idea clave: cuando algo puede calcularse a partir de las props o el estado existentes, no lo pongas en el estado; calcúlalo durante el render. Así el código es más simple, más rápido (un solo render) y no puede desincronizarse. Si el cálculo fuera muy costoso, la herramienta sería `useMemo`, no un efecto.

Referencia: https://react.dev/learn/you-might-not-need-an-effect
