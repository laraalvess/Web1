// Ejercicio 08 · Modo oscuro
// Alumna: Lara Alves
import Boton from './components/Boton'
import CabeceraEjercicio from './components/CabeceraEjercicio'
import { useModoOscuro } from './hooks/useModoOscuro'

export default function App() {
  // El hook hace document.documentElement.classList.toggle('dark')
  const [oscuro, alternar] = useModoOscuro()

  return (
    <section>
      <CabeceraEjercicio numero={8} titulo="Modo oscuro">
        La variante dark: está configurada por clase con @custom-variant en
        src/index.css.
      </CabeceraEjercicio>

      <div className="space-y-4 rounded-xl bg-white p-8 text-gray-900 shadow-sm dark:bg-gray-900 dark:text-gray-100">
        <h2 className="text-2xl font-bold">
          Modo actual: {oscuro ? 'oscuro' : 'claro'}
        </h2>
        <p>
          Cada color va acompañado de su pareja dark: (bg-white dark:bg-gray-900
          y text-gray-900 dark:text-gray-100) para que el contraste se mantenga
          en ambos temas.
        </p>
        <Boton onClick={alternar} aria-pressed={oscuro}>
          {oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        </Boton>
      </div>
    </section>
  )
}
