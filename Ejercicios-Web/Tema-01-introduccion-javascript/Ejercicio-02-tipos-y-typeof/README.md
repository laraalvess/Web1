# Ejercicio 2 · Tipos y typeof

**Alumna:** Lara Alves

## Enunciado

Declara una variable de cada tipo primitivo y muestra por consola su valor y su `typeof`. Comenta por qué `typeof null` es `"object"`.

## Cómo probarlo

Abre `index.html` en el navegador. El resultado sale en la consola del navegador (F12 → Console).

## Ficheros

- `index.html`: la página, que carga `app.js` con `defer`.
- `app.js`: la solución.
- `styles.css`: estilos básicos.

## Por qué `typeof null` es `"object"`

Es un error histórico de la primera versión de JavaScript (1995). Los valores se guardaban
con una etiqueta de tipo y la de los objetos era `0`; `null` se representaba como el puntero
nulo (todo ceros), así que `typeof` lo interpretaba como un objeto. No se ha corregido porque
rompería páginas existentes. Para comprobar `null` se usa `valor === null`.
