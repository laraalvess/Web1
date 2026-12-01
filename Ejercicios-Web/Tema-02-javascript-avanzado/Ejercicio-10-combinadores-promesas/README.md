# Ejercicio 10 · Combinadores de promesas

**Alumna:** Lara Alves

## Enunciado

Crea tres funciones que devuelvan promesas con `setTimeout` de distinta duración. Compara el comportamiento de `Promise.all`, `Promise.allSettled` y `Promise.race` cuando una de ellas rechaza.

## Cómo ejecutarlo

```powershell
node ejercicio.mjs
```

Necesita Node 22 o superior.

## Comparación

| Combinador | Qué pasa cuando una promesa rechaza |
|---|---|
| `Promise.all` | Rechaza en cuanto falla una, con ese error. Se pierden los resultados de las demás. |
| `Promise.allSettled` | No rechaza nunca. Espera a todas y devuelve `{ status, value / reason }` de cada una. |
| `Promise.race` | Se queda con la primera que termine. Si la primera es la que falla, rechaza; si no, el fallo se ignora. |
