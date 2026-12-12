# 🎬 CineClub — M6 · Boss Final (Next.js 16)

Catálogo de películas con buscador, una página de detalle por película y un sistema de likes. Hecho con **Next.js 16 (App Router)**, Server Components y un API propio con Route Handlers.

**Producción (Vercel):** https://mision6.vercel.app

## Cómo arrancarlo

Requisitos: Node.js 22.12 o superior.

```bash
npm install        # instala las dependencias
npm run dev        # desarrollo → http://localhost:3000
npm test           # tests con Vitest
npm run build      # build de producción
npm start          # arranca el build
```

## Estructura

```
app/
  layout.tsx                    Layout raíz (cabecera, menú, pie)
  page.tsx                      Inicio (Server Component) con las 3 películas más recientes
  not-found.tsx                 404 general
  peliculas/
    layout.tsx                  Layout ANIDADO de la sección /peliculas
    page.tsx                    /peliculas: lista (Server) + buscador (Client)
    loading.tsx                 Estado de carga de la lista
    error.tsx                   Error boundary ('use client' obligatorio)
    [slug]/
      page.tsx                  /peliculas/:slug — ruta dinámica, notFound()
      not-found.tsx             "Esta película no está en el catálogo"
      loading.tsx               Carga del detalle (y <Suspense> para leer params)
  api/peliculas/
    route.ts                    GET /api/peliculas?q=
    [slug]/route.ts             GET /api/peliculas/:slug
    [slug]/votos/route.ts       POST /api/peliculas/:slug/votos
components/
  PeliculaCard.tsx              Tarjeta (sin estado, vale en servidor y cliente)
  BuscadorPeliculas.tsx         'use client' — buscador que llama al API
  BotonVoto.tsx                 'use client' — botones de like que hacen POST al API
  BotonTema.tsx                 'use client' — botón 🌓 de modo claro/oscuro
lib/
  peliculas.ts                  Capa de datos (lista en memoria) + filtro
  validacion.ts                 Validación del cuerpo del POST
  orden.ts                      Ordenar por likes, año o título (separado para que el cliente no cargue los datos)
*.test.ts / *.test.tsx          Tests con Vitest y React Testing Library
```

## API

| Método | Ruta | Respuestas |
|---|---|---|
| GET | `/api/peliculas?q=texto` | 200 con la lista (filtrada por título, director o género, sin importar tildes) |
| GET | `/api/peliculas/:slug` | 200 con la película · 404 si no existe |
| POST | `/api/peliculas/:slug/votos` con body `{"voto": 1}` o `{"voto": -1}` | 201 `{slug, likes}` · 400 si el cuerpo no es válido · 404 si la película no existe |

Cualquier otro método (por ejemplo DELETE) devuelve 405; lo hace Next automáticamente.

## Decisiones

- **Server Components por defecto.** Las páginas leen los datos llamando directamente a `lib/peliculas.ts` en el servidor: no hace falta pasar por HTTP para hablar con uno mismo.
- **`'use client'` solo en 4 archivos:** `BuscadorPeliculas` (estado + onChange + fetch), `BotonVoto` (estado + onClick + fetch), `BotonTema` (onClick + localStorage + document) y `error.tsx` (Next lo obliga). `PeliculaCard` no lleva directiva porque no tiene estado, así que sirve en los dos lados.
- **Ordenar en el buscador:** el selector "Ordenar por" usa `ordenarPeliculas` de `lib/orden.ts`. Va en un archivo aparte de `peliculas.ts` porque el buscador es un Client Component: si importara de `peliculas.ts`, la lista de películas en memoria acabaría también en el código que se descarga el navegador.
- **El API se consume desde el cliente:** el buscador hace `GET /api/peliculas?q=` y los botones hacen `POST /api/peliculas/:slug/votos`.
- **Modo claro / oscuro:** por defecto la web sigue el modo del sistema de quien la visita (`@media (prefers-color-scheme: light)` en `globals.css`, solo CSS). Además, el botón 🌓 de la cabecera permite cambiarlo a mano: pone `data-tema="claro"` u `"oscuro"` en `<html>` y lo guarda en `localStorage` para la próxima visita.
- **Errores:** `notFound()` en la ruta dinámica (con su `not-found.tsx`), `error.tsx` para fallos inesperados y `loading.tsx` mientras carga.

## Uso de IA

- **Herramienta:** Claude (chat de claude.ai). Lo usé como un agente: le pasé el enunciado y me devolvió el código completo del proyecto y una guía paso a paso. Yo puse el proyecto en mi ordenador, lo arranqué, hice los commits, lo subí a GitHub y lo probé todo.
- **Prompts reales:**
  1. Pegué el enunciado completo del M6 («U6 · Framework Next.js — M6 · Boss Final: Next.js… una aplicación Next.js 16 con App Router que combine Server Components, una ruta dinámica y un Route Handler propio…») para que me preparase un documento paso a paso.
  2. La primera versión iba de "bosses" de la asignatura y no la entendía, así que le pedí: «si porfii, cambialo a pelisss». Rehízo los datos, las rutas y los componentes con el tema de películas.
  3. «no has cambiado lo del color, sigue apareciendo light solo en configuración». El modo automático no me bastaba: quería poder elegirlo yo en la propia web, así que se añadió el botón 🌓.
- **Qué hizo la IA:** todo el código (páginas, layouts, Route Handlers, componentes, estilos y tests), el README y la guía.
- **Qué hice yo:** elegir el tema de películas, pedir el modo claro/oscuro con botón (vi que el ajuste "Light" de la herramienta de Next solo cambiaba esa herramienta y no mi web), arrancar el proyecto en mi ordenador (incluido arreglar el bloqueo de PowerShell que no dejaba ejecutar `npm`), subir el proyecto a GitHub con GitHub Desktop y después hacer un commit por cada mejora (botón de tema, tests de validación, películas nuevas, contador del buscador), desplegarlo en Vercel (https://mision6.vercel.app, eligiendo Mision6 como Root Directory porque el repositorio Web1 tiene todas las misiones) y comprobar que funcionaba.
- **Cómo lo verifiqué:**
  - Abrí los GET del API en el navegador y probé el POST con `curl` (201 con un voto válido, 400 con un voto inválido o un JSON roto, 404 con una película que no existe y 405 con DELETE).
  - Di like en la web y recargué la página para ver que el número se mantenía. En la pestaña Network (F12) comprobé que el buscador y los botones llaman a mi API.
  - Escribí URLs que no existen para ver los dos `not-found` y forcé un `throw` temporal para ver `error.tsx`.
  - Pasé `npm test`, `npm run lint` y `npm run build` sin errores.
- **Comprobado en la documentación:** en Next 16, `error.tsx` recibe `retry` y no `reset` como en muchos tutoriales antiguos. Se miró en `node_modules/next/dist/docs`.
- **Errores de la IA que se detectaron y se corrigieron:**
  1. Los likes del API y los de la página no coincidían (el API decía 6 y la página 5). Next empaqueta por separado páginas y Route Handlers, así que cada uno tenía su propia copia de la lista. Se arregló guardando la lista en `globalThis`.
  2. El linter marcó un `setState` síncrono dentro de un `useEffect` en el buscador. Se cambió para calcular la lista en el render.
  3. Al instalar Vitest, npm dio un error de dependencias (ERESOLVE) por la versión de `@types/node`. Se resolvió instalando `@types/node@22`.
  4. Al arrancar `npm run dev` en mi ordenador, Next avisó en la terminal: *"Route /peliculas/[slug]: Next.js encountered URL data during prerendering… `params` accessed outside of `<Suspense>`"*. Con las "instant navigations" de Next 16.3+, leer `params` fuera de un `<Suspense>` puede hacer lenta la navegación. Se arregló añadiendo `app/peliculas/[slug]/loading.tsx`, que crea ese `<Suspense>` alrededor de la página.
  5. El primer test del botón 🌓 daba por hecho que el sistema estaba en modo oscuro, pero el navegador falso de los tests (jsdom) responde que está en claro, y el test falló. Se corrigió simulando el modo del sistema en cada test (claro y oscuro), y así se prueban los dos casos.
  6. Al cambiar el tema, el test del botón buscaba el texto "me gusta" y encontraba dos botones ("Me gusta" y "No me gusta"). Se corrigió buscando el nombre exacto del botón.
  7. La primera versión de "Ordenar por" ponía la función de ordenar dentro de `lib/peliculas.ts`. Como el buscador es un Client Component, eso metía también la lista de películas en memoria en el código del navegador. Se movió a `lib/orden.ts`.

## Autopsia

1. **Guardar los datos en memoria (lista en `globalThis`).** Es lo más sencillo y suficiente para la práctica, pero los likes se pierden al reiniciar el servidor y en Vercel cada instancia puede tener su propia copia. *Descarté* guardar en un archivo JSON (en Vercel el sistema de archivos es de solo lectura) y montar una base de datos real (Postgres o Supabase), que sería lo correcto en producción pero demasiada infraestructura para esta misión.
2. **Los Server Components NO hacen `fetch` a mi propio API.** Las páginas llaman a `lib/peliculas.ts` directamente y el API solo lo usa el navegador. *Descarté* hacer `fetch("http://localhost:3000/api/peliculas")` desde el servidor: es un viaje HTTP innecesario, obliga a conocer la URL completa y falla en `npm run build` porque en ese momento el servidor no está encendido.
