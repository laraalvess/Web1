# Ejercicio 8 · Asincronía y orden

**Alumna:** Lara Alves

## Enunciado

Sin ejecutarlo, predice el orden de salida del siguiente código y luego compruébalo: combina `console.log` síncronos, un `setTimeout(…, 0)` y un `Promise.resolve().then(…)`. Explica el resultado con el modelo del event loop.

## Cómo ejecutarlo

```powershell
node ejercicio.mjs
```

Necesita Node 22 o superior.

## Predicción y resultado

- **Predicción:** `A, D, C, B`
- **Resultado real:** `A, D, C, B`

**Por qué:** `A` y `D` son síncronos y salen primero. El callback del `setTimeout` va a la cola
de macrotareas y el `.then` a la cola de microtareas. Cuando la call stack se vacía, el event
loop vacía **todas** las microtareas (`C`) antes de tomar **una** macrotarea (`B`). Por eso la
promesa sale antes aunque el timeout sea 0.
