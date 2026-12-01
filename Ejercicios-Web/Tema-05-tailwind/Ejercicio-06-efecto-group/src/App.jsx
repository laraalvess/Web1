// Ejercicio 06 · Efecto group
// Alumna: Lara Alves
import CabeceraEjercicio from './components/CabeceraEjercicio'
import { IconoFlecha } from './components/Iconos'

export default function App() {
  return (
    <section>
      <CabeceraEjercicio numero={6} titulo="Efecto group">
        Al pasar el ratón por cualquier parte de la tarjeta (o enfocarla con
        Tab) el título cambia de color y la flecha se desplaza.
      </CabeceraEjercicio>

      {/* group en el padre; group-hover / group-focus-visible en los hijos */}
      <a
        href="https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state"
        target="_blank"
        rel="noreferrer"
        className="group block max-w-sm rounded-xl bg-white p-6 shadow-md transition hover:shadow-lg focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-hidden dark:bg-slate-800 dark:focus-visible:ring-indigo-400"
      >
        <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-900 transition-colors group-hover:text-indigo-700 group-focus-visible:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-300 dark:group-focus-visible:text-indigo-300">
          Estilos según el padre
          <IconoFlecha className="size-5 transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" />
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Documentación oficial de Tailwind sobre la variante group.
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </p>
      </a>
    </section>
  )
}
