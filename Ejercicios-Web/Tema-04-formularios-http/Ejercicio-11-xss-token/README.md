# Ejercicio 11 · XSS y dónde vive el token

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `dompurify`.

## Enunciado

> **11. XSS y dónde vive el token.** Crea un componente `Bio` que reciba un texto "del usuario" con HTML dentro (`<img src=x onerror="alert(1)">`). Comprueba que interpolado con JSX se pinta como texto inofensivo; añade una variante con `dangerouslySetInnerHTML` y observa la diferencia; arréglala saneando con DOMPurify. Termina escribiendo en el README dos frases: dónde guardarías el token de sesión de tu aplicación y por qué.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

`Bio` tiene tres variantes: interpolado con JSX (se ve el texto literal), `dangerouslySetInnerHTML` sin sanear (el `onerror` ejecuta `alert(1)`; va tras un botón para que no salte al abrir) y `dangerouslySetInnerHTML` saneado con `DOMPurify.sanitize` (se elimina el `onerror` y se conserva el `<b>`).

## ¿Dónde guardaría el token de sesión?

Guardaría la sesión en una cookie `httpOnly` con `Secure` y `SameSite=Lax`, emitida por el
servidor, y nunca en `localStorage` ni en una variable de JavaScript. Así ningún script de la
página (ni un XSS ni una dependencia npm comprometida) puede leerla, y el riesgo de CSRF que
introduce se mitiga con `SameSite` y comprobando la cabecera `Origin` en el servidor.
