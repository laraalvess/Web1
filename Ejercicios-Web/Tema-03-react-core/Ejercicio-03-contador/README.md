# Ejercicio 03 · Contador con función actualizadora

**Alumna:** Lara Alves

Tema 03 · React core

## Enunciado

> **3. Contador con función actualizadora.** Implementa un contador con `useState`. Añade un botón "+3" que llame a `setCuenta` tres veces. Hazlo funcionar correctamente usando la función actualizadora `(c) => c + 1` y explica en un comentario por qué con `cuenta + 1` no funcionaría.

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

## Explicación: por qué `cuenta + 1` no funcionaría

`cuenta` es una constante con el valor de **este** render (una "foto" del estado). Si llamamos tres veces a `setCuenta(cuenta + 1)`, las tres llamadas equivalen a `setCuenta(0 + 1)`: React encola tres veces "pon 1" y el resultado final es 1, no 3. El estado no cambia hasta el siguiente render.

Con la función actualizadora `setCuenta((c) => c + 1)`, React encola funciones y las aplica en orden, pasando a cada una el resultado de la anterior: 0 → 1 → 2 → 3.

La misma explicación está como comentario en `src/App.jsx`, dentro de `sumarTres`.
