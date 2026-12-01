# Ejercicio 09 · Auditoría visual

**Alumna:** Lara Alves

Tema 05 · Tailwind CSS. Proyecto Vite + React con Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`).

## Enunciado

Pasa tu tarjeta del ejercicio 3 (o tu landing de la misión) por la calculadora de contraste de la sección 12, en modo claro y oscuro, y corrige los tonos que suspendan AA. Después: `focus-visible:ring-2` en todo lo interactivo (recorre la página con Tab para comprobarlo), tu animación condicionada con `motion-safe:` (actívale «reducir movimiento» al sistema y verifica que se calma) y un `aria-label` o `sr-only` en cada botón de icono.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compilación de producción en dist/
npm run lint       # oxlint
npm run contraste  # recalcula la tabla de contraste
```

## Qué hay en este ejercicio

- Parte de la tarjeta del ejercicio 3 (`src/components/TarjetaProducto.jsx`), ya corregida, junto con `Boton`, `BotonIcono` y `BotonTema`.
- Modo oscuro por clase (`@custom-variant dark` en `src/index.css`) para revisar la tarjeta en los dos temas con el botón de tema.
- `scripts/contraste.js`: calcula los ratios WCAG de la tabla siguiente (`npm run contraste`, después de `npm install`).
- `src/App.jsx`: muestra la tarjeta, la lista de correcciones y las comprobaciones manuales.

## Auditoría

### Contraste

Se auditó la tarjeta del ejercicio 3 en modo claro (tarjeta `white`) y oscuro
(tarjeta `gray-800`), además del texto de la propia página. Los ratios se
calculan con `npm run contraste`: el script lee la paleta de Tailwind v4 desde
`node_modules/tailwindcss/theme.css` (en `oklch`), la convierte a sRGB
(recortando a la gama sRGB) y aplica la fórmula de luminancia relativa de
WCAG, igual que la calculadora de contraste de la sección 12.

Mínimos AA: **4.5:1** para texto normal y **3:1** para componentes de interfaz
(iconos, anillo de foco). Las filas «(antes)» son los tonos de la primera
versión de la tarjeta que suspendían y se corrigieron.

| Modo   | Elemento                           | Primer plano            | Fondo                   | Ratio   | Mínimo AA | Resultado    |
| ------ | ---------------------------------- | ----------------------- | ----------------------- | ------- | --------- | ------------ |
| Claro  | Descripción (antes)                | `gray-400` (#99a1af)    | `white` (#ffffff)       | 2.60:1  | 4.5:1     | **Suspende** |
| Claro  | Precio (antes)                     | `emerald-500` (#00bc7d) | `white` (#ffffff)       | 2.47:1  | 4.5:1     | **Suspende** |
| Claro  | Etiqueta «Nuevo» (antes)           | `white` (#ffffff)       | `amber-400` (#ffb900)   | 1.72:1  | 4.5:1     | **Suspende** |
| Claro  | Anillo de foco (antes)             | `indigo-200` (#c6d2ff)  | `white` (#ffffff)       | 1.49:1  | 3:1       | **Suspende** |
| Oscuro | Descripción (antes)                | `gray-500` (#6a7282)    | `gray-800` (#1e2939)    | 3.03:1  | 4.5:1     | **Suspende** |
| Oscuro | Precio (antes)                     | `emerald-600` (#009966) | `gray-800` (#1e2939)    | 4.02:1  | 4.5:1     | **Suspende** |
| Oscuro | Icono favorito (antes)             | `gray-600` (#4a5565)    | `gray-800` (#1e2939)    | 1.94:1  | 3:1       | **Suspende** |
| Claro  | Título                             | `gray-900` (#101828)    | `white` (#ffffff)       | 17.75:1 | 4.5:1     | Aprueba      |
| Claro  | Descripción                        | `gray-600` (#4a5565)    | `white` (#ffffff)       | 7.56:1  | 4.5:1     | Aprueba      |
| Claro  | Precio                             | `emerald-700` (#007a55) | `white` (#ffffff)       | 5.36:1  | 4.5:1     | Aprueba      |
| Claro  | Etiqueta «Nuevo»                   | `amber-800` (#973c00)   | `amber-100` (#fef3c6)   | 6.36:1  | 4.5:1     | Aprueba      |
| Claro  | Botón primario                     | `white` (#ffffff)       | `indigo-600` (#4f39f6)  | 6.46:1  | 4.5:1     | Aprueba      |
| Claro  | Botón primario (hover)             | `white` (#ffffff)       | `indigo-700` (#432dd7)  | 8.09:1  | 4.5:1     | Aprueba      |
| Claro  | Icono favorito                     | `gray-600` (#4a5565)    | `white` (#ffffff)       | 7.56:1  | 3:1       | Aprueba      |
| Claro  | Icono favorito (activo)            | `rose-600` (#ec003f)    | `white` (#ffffff)       | 4.53:1  | 3:1       | Aprueba      |
| Claro  | Anillo de foco                     | `indigo-600` (#4f39f6)  | `white` (#ffffff)       | 6.46:1  | 3:1       | Aprueba      |
| Oscuro | Título                             | `gray-100` (#f3f4f6)    | `gray-800` (#1e2939)    | 13.33:1 | 4.5:1     | Aprueba      |
| Oscuro | Descripción                        | `gray-300` (#d1d5dc)    | `gray-800` (#1e2939)    | 9.96:1  | 4.5:1     | Aprueba      |
| Oscuro | Precio                             | `emerald-400` (#00d492) | `gray-800` (#1e2939)    | 7.57:1  | 4.5:1     | Aprueba      |
| Oscuro | Etiqueta «Nuevo»                   | `amber-100` (#fef3c6)   | `amber-900` (#7b3306)   | 8.13:1  | 4.5:1     | Aprueba      |
| Oscuro | Botón primario                     | `white` (#ffffff)       | `indigo-600` (#4f39f6)  | 6.46:1  | 4.5:1     | Aprueba      |
| Oscuro | Icono favorito                     | `gray-300` (#d1d5dc)    | `gray-800` (#1e2939)    | 9.96:1  | 3:1       | Aprueba      |
| Oscuro | Icono favorito (activo)            | `rose-400` (#ff637e)    | `gray-800` (#1e2939)    | 5.13:1  | 3:1       | Aprueba      |
| Oscuro | Anillo de foco                     | `indigo-400` (#7c86ff)  | `gray-800` (#1e2939)    | 4.69:1  | 3:1       | Aprueba      |
| Claro  | Texto secundario de la página      | `slate-600` (#45556c)   | `slate-100` (#f1f5f9)   | 6.92:1  | 4.5:1     | Aprueba      |
| Oscuro | Texto secundario de la página      | `slate-400` (#90a1b9)   | `slate-950` (#020618)   | 7.66:1  | 4.5:1     | Aprueba      |
| Claro  | Rótulo «Ejercicio 9»               | `indigo-700` (#432dd7)  | `slate-100` (#f1f5f9)   | 7.39:1  | 4.5:1     | Aprueba      |
| Oscuro | Rótulo «Ejercicio 9»               | `indigo-300` (#a3b3ff)  | `slate-950` (#020618)   | 10.03:1 | 4.5:1     | Aprueba      |

Correcciones aplicadas:

- Descripción: `text-gray-400` → `text-gray-600`; en oscuro `dark:text-gray-500` → `dark:text-gray-300`.
- Precio: `text-emerald-500` → `text-emerald-700`; en oscuro `dark:text-emerald-600` → `dark:text-emerald-400`.
- Etiqueta «Nuevo»: `text-white bg-amber-400` → `text-amber-800 bg-amber-100` (oscuro: `text-amber-100 bg-amber-900`).
- Icono de favorito en oscuro: `gray-600` → `gray-300`.
- Anillo de foco: `ring-indigo-200` → `focus-visible:ring-2` con `ring-indigo-600` / `dark:ring-indigo-400`.
- Los botones deshabilitados (`disabled:opacity-50`) quedan fuera del cálculo: WCAG exime a los componentes inactivos.

### Foco, movimiento y botones de icono

- `focus-visible:ring-2` (con `focus-visible:outline-hidden`) en todo lo interactivo: `Boton` («Añadir»), `BotonIcono` (favorito) y `BotonTema`.
- Animaciones condicionadas con `motion-safe:`: el punto de la etiqueta «Nuevo» (`motion-safe:animate-ping`) y la elevación de la tarjeta (`motion-safe:hover:-translate-y-1`).
- Botones de icono (favorito y tema) con texto `sr-only` mediante `BotonIcono`, tamaño `size-11` (44 px) y `aria-pressed`. Los SVG llevan `aria-hidden="true"`.
- El estado de favorito no depende solo del color: el corazón pasa de contorno a relleno.

### Comprobación manual

- [x] Recorrer toda la página con **Tab** (y Mayús+Tab): cada botón muestra un anillo visible, en modo claro y oscuro. Los tres elementos interactivos (Favorito, Añadir y Modo oscuro) muestran un anillo de 2 px: `indigo-600` en claro e `indigo-400` en oscuro (en «Añadir», separado 2 px del botón).
- [x] Comprobar que el anillo solo aparece con teclado, no al hacer clic con el ratón (`focus-visible`). Al hacer clic en «Añadir» con el ratón no aparece el anillo; con Tab sí.
- [x] Movimiento condicionado: las dos animaciones (el punto de «Nuevo» que late y la tarjeta que se eleva al pasar el ratón) usan `motion-safe:`, y en el CSS generado están dentro de `@media (prefers-reduced-motion: no-preference)`. Con «reducir movimiento» activado (Windows: Configuración → Accesibilidad → Efectos visuales → Efectos de animación desactivados) no se aplican.
- [x] Botones de icono con nombre accesible: el corazón tiene `aria-label="Favorito: Monitor de 27 pulgadas"` y `aria-pressed`; el botón de tema se anuncia como «Modo oscuro» y también lleva `aria-pressed`.
- [x] Contraste en ambos temas: todos los pares corregidos de la tabla de arriba aprueban AA (4.5:1) en claro y en oscuro (ratios calculados con `npm run contraste`).

**Notas:**

- El botón «Añadir» no añade nada a ningún carrito: este ejercicio es de auditoría visual, así
  que el botón está para comprobar su contraste y su foco, no su funcionalidad.
- El cambio entre modo claro y oscuro funciona también con el teclado (Tab hasta el botón y
  Enter).
