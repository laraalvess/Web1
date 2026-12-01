# Ejercicio 4 · Copia profunda

**Alumna:** Lara Alves

## Enunciado

Crea un objeto `config` con al menos un objeto anidado. Haz una copia con spread y otra con `structuredClone`. Modifica el objeto anidado en cada copia y explica con `console.log` por qué los resultados difieren.

## Cómo ejecutarlo

```powershell
node ejercicio.mjs
```

Necesita Node 22 o superior.

## Explicación

El spread (`{ ...config }`) hace una copia **superficial**: copia las propiedades del primer
nivel, pero `notificaciones` es una referencia a un objeto, así que la copia y el original
apuntan al mismo objeto anidado y modificarlo en uno se ve en el otro.
`structuredClone` hace una copia **profunda**: duplica también los objetos anidados, por eso
los cambios en esa copia no afectan al original.
