# Ejercicio 13 · Las tres capas

**Alumna:** Lara Alves

## Enunciado

Describe, para un botón "Me gusta" de una red social, qué parte corresponde a HTML, cuál a CSS y cuál a JavaScript. Explica qué seguiría funcionando si JavaScript estuviera desactivado (mejora progresiva).

## Respuesta

**HTML (contenido y estructura):** el propio `<button>` con su texto o icono ("Me gusta") y el
número de "me gusta". Si el botón va dentro de un `<form method="post">` que envía el like al
servidor, eso también es HTML.

**CSS (presentación):** el color, el corazón vacío o relleno, el tamaño y la forma del botón,
los estados `:hover` y `:focus` y la animación al pulsarlo.

**JavaScript (comportamiento):** escuchar el `click`, marcar el botón como pulsado, sumar uno
al contador en pantalla sin recargar la página y enviar la petición al servidor con `fetch`
en segundo plano.

**Si JavaScript estuviera desactivado:** el botón se seguiría viendo igual, porque HTML y CSS
no dependen de JavaScript. Si está hecho como un `<form method="post">`, también seguiría
funcionando: al pulsarlo se envía el formulario de la forma clásica y la página se recarga con
el like ya contado. Lo que se pierde es la experiencia mejorada: la actualización instantánea
sin recarga y la animación. Esa es la idea de la mejora progresiva: una base que funciona solo
con HTML, y JavaScript como capa que la mejora.
