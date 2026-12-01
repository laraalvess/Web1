# Ejercicio 12 · Explora las DevTools

**Alumna:** Lara Alves

## Enunciado

Abre cualquier web con F12. En la pestaña **Elements**, cambia en vivo el texto de un titular. En **Network**, recarga la página e identifica la petición del documento HTML: anota su código de estado y su tiempo de carga.

## Respuesta

Web utilizada: **MDN Web Docs** (https://developer.mozilla.org/es/).

### Pestaña Elements
1. Abro la web y pulso **F12**.
2. Con el selector de elementos (icono de la flecha, arriba a la izquierda de DevTools) hago clic en el titular principal.
3. En el panel Elements hago doble clic sobre el texto del `<h1>`, que pone
   *"Recursos para desarrolladores, por desarrolladores"*, lo cambio por
   *"Título cambiado en vivo"* y pulso Enter.
4. El cambio se ve al momento en la página, pero solo en mi navegador: no modifica el
   servidor y desaparece al recargar.

### Pestaña Network
1. Abro la pestaña **Network** y recargo con **F5**.
2. La primera petición de la lista, de tipo `document`, es el HTML de la página.
3. Anoto su código de estado (columna *Status*) y su tiempo (columna *Time*).

| Web visitada | Código de estado | Tiempo de carga |
|---|---|---|
| https://developer.mozilla.org/es/ | **200** | **188 ms** |

- **200 OK:** la petición ha ido bien y el servidor ha enviado el documento. Es el resultado
  que he obtenido.
- **188 ms** es lo que tarda en llegar el documento HTML. La página completa (con imágenes,
  CSS y scripts) tardó unos 700 ms en cargar, porque después del HTML el navegador hace
  muchas más peticiones.
- **304 Not Modified:** el navegador ya tenía el documento en caché y el servidor le indica
  que lo reutilice (por eso suele tardar menos).
