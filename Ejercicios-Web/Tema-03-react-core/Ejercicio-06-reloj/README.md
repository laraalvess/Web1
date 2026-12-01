# Ejercicio 06 · Reloj con useEffect

**Alumna:** Lara Alves

Tema 03 · React core

## Enunciado

> **6. Reloj con useEffect.** Crea un componente `Reloj` que muestre la hora actual y se actualice cada segundo con `setInterval`. Incluye la función de limpieza correcta. Añade un botón en el padre para montar/desmontar el reloj y comprueba en la consola que el intervalo se limpia al desmontar.

## Cómo ejecutarlo

Requiere Node.js. Desde esta carpeta:

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente http://localhost:5173).

Otros scripts: `npm run build` (compilación de producción), `npm run preview` (sirve la compilación) y `npm run lint` (Oxlint).

## Dónde está la solución

El código está en `src/App.jsx` (y los subcomponentes en `src/`).

## Cómo comprobar la limpieza

Abre la consola del navegador (F12). Al montar el reloj aparece "Reloj montado: intervalo iniciado" y al pulsar "Desmontar reloj" aparece "Reloj desmontado: intervalo limpiado".

En desarrollo, `StrictMode` monta, desmonta y vuelve a montar una vez para comprobar que la limpieza es correcta, por eso al inicio aparecen dos mensajes de montaje (y uno de desmontaje entre ellos).

El componente `Reloj` está en `src/Reloj.jsx` y el padre con el botón en `src/App.jsx`.
