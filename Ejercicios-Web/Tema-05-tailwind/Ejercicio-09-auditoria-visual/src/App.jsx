// Ejercicio 09 · Auditoría visual
// Alumna: Lara Alves
import BotonTema from './components/BotonTema'
import CabeceraEjercicio from './components/CabeceraEjercicio'
import TarjetaProducto from './components/TarjetaProducto'
import { productos } from './data/productos'

// Correcciones aplicadas a la tarjeta del ej. 3 (detalle y ratios en el README)
const correcciones = [
  'Descripción: text-gray-400 → text-gray-600 (2.60 → 7.56:1); en oscuro text-gray-500 → text-gray-300.',
  'Precio: text-emerald-500 → text-emerald-700 (2.47 → 5.36:1); en oscuro text-emerald-600 → text-emerald-400.',
  'Etiqueta «Nuevo»: texto blanco sobre amber-400 → amber-800 sobre amber-100.',
  'Anillo de foco: focus-visible:ring-2 con indigo-600 (claro) e indigo-400 (oscuro) en todo lo interactivo.',
  'Animaciones (punto de «Nuevo» y elevación al pasar el ratón) solo con motion-safe:.',
  'Botón de favorito: solo icono, con texto sr-only y aria-pressed.',
]

const pruebasManuales = [
  'Recorre la página con Tab: cada botón y enlace muestra un anillo visible.',
  'Activa «reducir movimiento» en el sistema: el punto deja de latir y la tarjeta no se eleva.',
  'Cambia a modo oscuro y repite ambas comprobaciones.',
]

export default function App() {
  const [producto] = productos

  return (
    <section>
      <CabeceraEjercicio numero={9} titulo="Auditoría visual">
        La tarjeta del ejercicio 3 tras corregir el contraste (AA en claro y en
        oscuro), el foco, el movimiento y los botones de icono.
      </CabeceraEjercicio>

      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <TarjetaProducto {...producto} />

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <BotonTema />
            <p className="text-slate-600 dark:text-slate-400">
              Revisa la tarjeta en los dos temas.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Correcciones</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
              {correcciones.map((texto) => (
                <li key={texto}>{texto}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Comprobación manual</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
              {pruebasManuales.map((texto) => (
                <li key={texto}>{texto}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
