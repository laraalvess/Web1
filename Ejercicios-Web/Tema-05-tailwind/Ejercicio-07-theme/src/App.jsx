// Ejercicio 07 · Personalización con @theme
// Alumna: Lara Alves
import CabeceraEjercicio from './components/CabeceraEjercicio'

// Usa los tokens definidos en el @theme de src/index.css:
// --color-marca → bg-marca, --font-display → font-display, --breakpoint-3xl → 3xl:
export default function App() {
  return (
    <section>
      <CabeceraEjercicio numero={7} titulo="Personalización con @theme">
        Color de marca, fuente Poppins y un breakpoint 3xl (1920 px) definidos
        en CSS, sin tailwind.config.js.
      </CabeceraEjercicio>

      <div className="rounded-2xl bg-marca p-8 font-display text-3xl font-semibold text-white md:text-4xl 3xl:text-6xl">
        Estilizado con mis tokens propios
      </div>

      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Amplía la ventana por encima de 1920 px para ver el texto en text-6xl.
      </p>
    </section>
  )
}
