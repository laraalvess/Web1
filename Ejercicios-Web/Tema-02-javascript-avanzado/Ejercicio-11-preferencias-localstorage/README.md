# Ejercicio 11 · Preferencias con localStorage

**Alumna:** Lara Alves

## Enunciado

Crea una página con un botón que alterne entre tema claro y oscuro (cambiando una clase del
`<body>`). Guarda la preferencia en `localStorage` y aplícala automáticamente al recargar.
Comprueba el valor guardado en la pestaña Application de las DevTools.

## Cómo probarlo

1. Abre `index.html` en el navegador.
2. Pulsa el botón para cambiar a tema oscuro y recarga la página: el tema se mantiene.
3. F12 → pestaña **Application** → **Local Storage** → clave `tema`, con valor `claro` u
   `oscuro`.

## Ficheros

- `index.html`: la página y los estilos de los dos temas (clase `oscuro` en el `<body>`).
- `tema.js`: lee la preferencia al cargar, la aplica y la guarda al pulsar el botón.
