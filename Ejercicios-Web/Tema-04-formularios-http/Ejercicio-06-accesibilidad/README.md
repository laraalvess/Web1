# Ejercicio 06 · Auditoría de accesibilidad

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`, `@hookform/resolvers`, `zod`.

## Enunciado

> **6. Auditoría de accesibilidad.** Vuelve al formulario del ejercicio 3 y pásale la prueba de fuego de la sección 4: guarda el ratón y complétalo solo con el teclado. Después blíndalo: etiquetas asociadas a cada campo (nada de placeholders sueltos), `autocomplete` donde aplique, `aria-invalid` y `aria-describedby` alimentados desde `formState.errors`, `role="alert"` en los mensajes de error, `setFocus` al primer campo con error y una región `role="status"` que anuncie el éxito. Si tienes un Mac o un móvil a mano, escúchalo con VoiceOver o TalkBack: es la mejor cura de humildad.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

Es el registro del ejercicio 3 (el esquema está copiado en `src/schemas/registro.js` para que este proyecto sea autónomo) con: `<label htmlFor>` en cada campo, `autoComplete`, `aria-invalid` y `aria-describedby` calculados desde `formState.errors`, `role="alert"` en los errores, `setFocus` al primer campo con error (en orden visual) y una región `role="status"` siempre presente para anunciar el éxito.

## Prueba manual

He completado el formulario guardando el ratón y usando solo el teclado.

**Solo con teclado**

- [x] Llego al formulario con <kbd>Tab</kbd> desde el principio de la página.
- [x] <kbd>Tab</kbd> recorre los campos en el orden visual: nombre, email, edad, contraseña, repetir, términos, botón.
- [x] En cada campo se ve claramente dónde está el foco (contorno morado de 3 px).
- [x] Marco y desmarco la casilla de términos con <kbd>Espacio</kbd>.
- [x] <kbd>Enter</kbd> dentro de un campo envía el formulario.
- [x] Al enviar con errores, el foco aterriza en el primer campo con error (Nombre).
- [x] El botón se puede alcanzar siempre (solo se deshabilita durante el envío).
- [x] Tras un envío correcto se muestra el mensaje de éxito: "Cuenta creada para Lara Alves."

**Preparado para lector de pantalla** (comprobado inspeccionando la página)

- [x] Cada campo tiene su `<label>` asociada (no depende de un placeholder).
- [x] Un campo con error tiene `aria-invalid="true"` y `aria-describedby` apuntando a su mensaje de error.
- [x] El campo de contraseña enlaza también la ayuda "Mínimo 8 caracteres" en su `aria-describedby`.
- [x] Los mensajes de error tienen `role="alert"`, así que se anuncian al aparecer.
- [x] El éxito se muestra en una región `role="status"` que está siempre en la página, y el foco no se mueve.
- [x] `autocomplete`: `name` en nombre, `email` en email y `new-password` en las dos contraseñas.

**Notas de lo que he encontrado:**

- Con el formulario vacío, al pulsar Enter salen a la vez los errores de nombre, email, edad,
  contraseña y términos, y el foco salta solo al campo Nombre. Así se puede ir corrigiendo
  campo a campo con Tab sin tocar el ratón.
- El error de "Las contraseñas no coinciden" no aparece mientras haya otros errores de tipo
  (por ejemplo, los términos sin aceptar). Es el comportamiento de Zod 4 que explica el
  temario: si falla un `z.literal`, el `.refine` no llega a ejecutarse.
- No he podido probarlo con un lector de pantalla real (VoiceOver o TalkBack); he comprobado
  que todos los atributos que usan los lectores están puestos correctamente.
