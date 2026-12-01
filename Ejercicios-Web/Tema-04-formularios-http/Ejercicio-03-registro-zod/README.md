# Ejercicio 03 · Registro validado con Zod

**Alumna:** Lara Alves

Tema 04 · Formularios y peticiones HTTP. Proyecto Vite + React independiente.

Dependencias: `react`, `react-dom`, `react-hook-form`, `@hookform/resolvers`, `zod`.

## Enunciado

> **3. Registro validado con Zod.** Reescribe el formulario de registro de la unidad usando `zodResolver`. Añade un campo `edad` (mayor de 18, usa `z.coerce.number()`) y la validación cruzada de que las dos contraseñas coincidan con `.refine`.

## Cómo ejecutarlo

```bash
npm install
npm run dev            # abre http://localhost:5173
```

Otros scripts: `npm run build` (compila a `dist/`), `npm run lint` (oxlint) y
`npm run preview` (sirve el build).

## Solución

- `src/schemas/registro.js`: esquema Zod con `edad` (`z.coerce.number()`, entero, mínimo 18) y `.refine` que asigna el error de contraseñas al campo `repetir`.
- `src/App.jsx`: formulario RHF con `resolver: zodResolver(esquemaRegistro)`. `deps: ["repetir"]` en la contraseña hace que se revalide la repetición al cambiarla.
