# Torneo Brawl · Landing

Misión M5 · Pixel Perfect — Web Development I.

Landing page de un torneo inventado de Brawl Stars, maquetada con **Tailwind CSS v4** (configuración CSS-first con `@import` y `@theme`, sin `tailwind.config.js`). Es responsive de móvil a escritorio, tiene modo oscuro y una animación de entrada.

## Cómo arrancarlo
Requisito: Node.js 20.19 o superior.

```
npm install
npm run dev
```
Abre http://localhost:5173. Para ver la versión de producción: `npm run build` y `npm run preview`.

## Qué tiene
- **Mobile-first:** el diseño base es el de móvil (360 px); `md:` (768 px) y `lg:` (1024 px) añaden columnas y la navegación.
- **Sistema de diseño en `@theme`** (`src/style.css`): colores (`papel`, `tinta`, `morado`, `amarillo`, `rosa`), fuentes, radio, sombras «duras» y la animación.
- **Flexbox y Grid:** Flexbox para la cabecera, los botones y los pasos; Grid para el hero y las tarjetas de modos.
- **Modo oscuro:** con `dark:` y un botón en la cabecera. Recuerda tu elección y, si no has elegido, usa el tema del sistema.
- **Imágenes:** retratos de brawlers desde la CDN de Brawlify (`cdn.brawlify.com`), con `alt`, tamaño reservado (`width`/`height`) y `loading="lazy"` en la galería. Necesitan conexión a internet.
- **Bonus:** `@keyframes subir` registrada dentro de `@theme` como `--animate-subir`, que genera la utilidad `animate-subir`. Se desactiva con `motion-reduce:animate-none` para quien prefiere menos movimiento.

## Estructura
```
├── index.html        # toda la maqueta con clases de Tailwind
├── vite.config.js    # plugin de Tailwind para Vite
├── package.json
└── src/
    ├── main.js       # punto de entrada
    ├── tema.js       # botón de modo claro/oscuro
    └── style.css     # @import "tailwindcss", @theme y el variante dark
```

## Uso de IA
He usado Claude (claude.ai) para esta práctica.

**Qué hizo Claude:** escribió el proyecto completo a partir del enunciado: la configuración de Tailwind v4, los tokens de `@theme`, la maqueta de la página, el modo oscuro y la animación.

**Prompt real:** *«Ayúdame a entender la práctica y cuando necesite ayuda te lo pido»* (adjuntando el enunciado).

**Cómo lo verifiqué:** Claude comprobó que el proyecto compila con `npm run build` y que el CSS generado incluye la utilidad `animate-subir` y los estilos `dark:`. Probe en el navegador el tamaño de la página web para ver como se vería en diferentes tamaños de pantallas: cómo se ve a 360, 768 y 1280 px (con F12 → modo dispositivo), el botón de modo oscuro, la animación…

**Qué escribí a mano:** Cambié el botón del modo oscuro y claro, añadí fotos a la web, y cuando le das a inscribir te lleva a donde tienes que ir para inscribirte.
## Autopsia
1. Los colores, las sombras y la animación están definidos una sola vez en `@theme` y se usan con utilidades (`bg-amarillo`, `shadow-bloque`, `animate-subir`), en vez de poner valores sueltos como `bg-[#ffd23f]` en el HTML. Así, si quiero cambiar el amarillo, lo cambio en un sitio y la página entera sigue siendo coherente. Descarté los valores arbitrarios en cada elemento: es más rápido de escribir, pero los colores acabarían repetidos y no habría sistema de diseño.
2. El modo oscuro se activa con una clase `.dark` (`@custom-variant dark`) y un botón, en vez de depender solo de `prefers-color-scheme`. Así el usuario puede elegir y se queda guardado, y si no ha elegido se usa el tema de su sistema. Descarté el modo oscuro automático sin botón: es menos código, pero quien tiene el sistema en un tema no podría cambiarlo solo para esta página.
