// Ejercicio 02 · Botones por estado
// Alumna: Lara Alves
import CabeceraEjercicio from './components/CabeceraEjercicio'

// Clases compartidas por los dos botones. Se usan enabled:hover y enabled:active
// para que el botón deshabilitado no reaccione al ratón.
const clasesBoton =
  'cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:outline-hidden enabled:hover:bg-blue-700 enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:focus:ring-blue-400 dark:focus:ring-offset-slate-950'

export default function App() {
  return (
    <section>
      <CabeceraEjercicio numero={2} titulo="Botones por estado">
        Pasa el ratón, haz clic (o pulsa Tab para ver el anillo de foco) y
        compara con el botón deshabilitado.
      </CabeceraEjercicio>

      <div className="flex flex-wrap gap-4">
        <button type="button" className={clasesBoton}>
          Botón activo
        </button>
        <button type="button" className={clasesBoton} disabled>
          Botón deshabilitado
        </button>
      </div>
    </section>
  )
}
