// Calcula el ratio de contraste WCAG de los pares de colores auditados (ej. 9).
// Lee la paleta real de Tailwind v4 (en oklch), la convierte a sRGB y aplica
// la misma fórmula de luminancia relativa que la calculadora de la sección 12.
// Uso: npm run contraste
import { readFileSync } from 'node:fs'

const temaTailwind = readFileSync(
  new URL('../node_modules/tailwindcss/theme.css', import.meta.url),
  'utf8',
)
const temaPropio = readFileSync(
  new URL('../src/index.css', import.meta.url),
  'utf8',
)

// Recoge todas las variables --color-* (primero las de Tailwind, luego las nuestras)
const paleta = {}
for (const css of [temaTailwind, temaPropio]) {
  for (const [, nombre, valor] of css.matchAll(
    /--color-([\w-]+):\s*([^;]+);/g,
  )) {
    paleta[nombre] = valor.trim()
  }
}

// oklch(L% C h) → sRGB [0-255] (conversión de Björn Ottosson, recortada a gama sRGB)
function oklchARgb(valor) {
  const [l, c, h] = valor
    .match(/oklch\(([^)]+)\)/)[1]
    .split(/\s+/)
    .map(parseFloat)
  const L = l / 100
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)

  const l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (L - 0.0894841775 * a - 1.291485548 * b) ** 3

  const lineal = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ]

  return lineal.map((canal) => {
    const x = Math.min(1, Math.max(0, canal))
    const gamma = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
    return Math.round(gamma * 255)
  })
}

function hexARgb(hex) {
  const limpio = hex.replace('#', '')
  const largo =
    limpio.length === 3 ? [...limpio].map((d) => d + d).join('') : limpio
  return [0, 2, 4].map((i) => parseInt(largo.slice(i, i + 2), 16))
}

function aHex(rgb) {
  return '#' + rgb.map((n) => n.toString(16).padStart(2, '0')).join('')
}

function rgbDe(nombre) {
  const valor = paleta[nombre]
  if (!valor) throw new Error(`Color desconocido: ${nombre}`)
  return valor.startsWith('#') ? hexARgb(valor) : oklchARgb(valor)
}

// Fórmula oficial WCAG 2.x
function luminancia(rgb) {
  const [r, g, b] = rgb
    .map((n) => n / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function ratio(colorA, colorB) {
  const [claro, oscuro] = [luminancia(colorA), luminancia(colorB)].sort(
    (x, y) => y - x,
  )
  return (claro + 0.05) / (oscuro + 0.05)
}

// [modo, elemento, primer plano, fondo, tipo] — tipo: 'texto' (4.5:1) o 'ui' (3:1)
const pares = [
  // Tarjeta (ej. 3) — versión original, antes de la auditoría
  ['Claro', 'Descripción (antes)', 'gray-400', 'white', 'texto'],
  ['Claro', 'Precio (antes)', 'emerald-500', 'white', 'texto'],
  ['Claro', 'Etiqueta «Nuevo» (antes)', 'white', 'amber-400', 'texto'],
  ['Claro', 'Anillo de foco (antes)', 'indigo-200', 'white', 'ui'],
  ['Oscuro', 'Descripción (antes)', 'gray-500', 'gray-800', 'texto'],
  ['Oscuro', 'Precio (antes)', 'emerald-600', 'gray-800', 'texto'],
  ['Oscuro', 'Icono favorito (antes)', 'gray-600', 'gray-800', 'ui'],
  // Tarjeta — versión corregida
  ['Claro', 'Título', 'gray-900', 'white', 'texto'],
  ['Claro', 'Descripción', 'gray-600', 'white', 'texto'],
  ['Claro', 'Precio', 'emerald-700', 'white', 'texto'],
  ['Claro', 'Etiqueta «Nuevo»', 'amber-800', 'amber-100', 'texto'],
  ['Claro', 'Botón primario', 'white', 'indigo-600', 'texto'],
  ['Claro', 'Botón primario (hover)', 'white', 'indigo-700', 'texto'],
  ['Claro', 'Icono favorito', 'gray-600', 'white', 'ui'],
  ['Claro', 'Icono favorito (activo)', 'rose-600', 'white', 'ui'],
  ['Claro', 'Anillo de foco', 'indigo-600', 'white', 'ui'],
  ['Oscuro', 'Título', 'gray-100', 'gray-800', 'texto'],
  ['Oscuro', 'Descripción', 'gray-300', 'gray-800', 'texto'],
  ['Oscuro', 'Precio', 'emerald-400', 'gray-800', 'texto'],
  ['Oscuro', 'Etiqueta «Nuevo»', 'amber-100', 'amber-900', 'texto'],
  ['Oscuro', 'Botón primario', 'white', 'indigo-600', 'texto'],
  ['Oscuro', 'Icono favorito', 'gray-300', 'gray-800', 'ui'],
  ['Oscuro', 'Icono favorito (activo)', 'rose-400', 'gray-800', 'ui'],
  ['Oscuro', 'Anillo de foco', 'indigo-400', 'gray-800', 'ui'],
  // Página
  ['Claro', 'Texto secundario de la página', 'slate-600', 'slate-100', 'texto'],
  [
    'Oscuro',
    'Texto secundario de la página',
    'slate-400',
    'slate-950',
    'texto',
  ],
  ['Claro', 'Rótulo «Ejercicio 9»', 'indigo-700', 'slate-100', 'texto'],
  ['Oscuro', 'Rótulo «Ejercicio 9»', 'indigo-300', 'slate-950', 'texto'],
]

const minimos = { texto: 4.5, ui: 3 }

console.log(
  '| Modo | Elemento | Primer plano | Fondo | Ratio | Mínimo AA | Resultado |',
)
console.log('| --- | --- | --- | --- | --- | --- | --- |')
for (const [modo, elemento, fg, bg, tipo] of pares) {
  const r = ratio(rgbDe(fg), rgbDe(bg))
  const ok = r >= minimos[tipo]
  console.log(
    `| ${modo} | ${elemento} | \`${fg}\` (${aHex(rgbDe(fg))}) | \`${bg}\` (${aHex(rgbDe(bg))}) | ${r.toFixed(2)}:1 | ${minimos[tipo]}:1 | ${ok ? 'Aprueba' : '**Suspende**'} |`,
  )
}
