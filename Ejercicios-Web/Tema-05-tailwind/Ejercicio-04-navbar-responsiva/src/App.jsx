// Ejercicio 04 · Navbar responsiva
// Alumna: Lara Alves
import { useState } from 'react'
import BotonIcono from './components/BotonIcono'
import CabeceraEjercicio from './components/CabeceraEjercicio'
import { IconoCerrar, IconoMenu } from './components/Iconos'

const enlaces = ['Inicio', 'Productos', 'Ofertas', 'Contacto']

const clasesEnlace =
  'rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-hidden dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-300 dark:focus-visible:ring-indigo-400'

export default function App() {
  const [abierto, setAbierto] = useState(false)

  return (
    <section>
      <CabeceraEjercicio numero={4} titulo="Navbar responsiva">
        Logo a la izquierda y enlaces a la derecha. Por debajo de md los enlaces
        se ocultan y aparece un botón de menú.
      </CabeceraEjercicio>

      <nav
        aria-label="Principal"
        className="rounded-xl bg-white shadow-sm dark:bg-slate-800"
      >
        <div className="flex items-center justify-between px-4 py-2">
          <a
            href="#inicio"
            className="rounded-md text-xl font-bold text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-hidden dark:text-indigo-300 dark:focus-visible:ring-indigo-400"
          >
            MiTienda
          </a>

          {/* Enlaces: ocultos en móvil, en fila a partir de md */}
          <ul className="hidden gap-2 md:flex">
            {enlaces.map((enlace) => (
              <li key={enlace}>
                <a href={`#${enlace.toLowerCase()}`} className={clasesEnlace}>
                  {enlace}
                </a>
              </li>
            ))}
          </ul>

          <BotonIcono
            etiqueta={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto(!abierto)}
            className="md:hidden"
          >
            {abierto ? <IconoCerrar /> : <IconoMenu />}
          </BotonIcono>
        </div>

        {/* Menú desplegable solo para móvil */}
        {abierto && (
          <ul
            id="menu-movil"
            className="space-y-1 border-t border-slate-200 p-2 md:hidden dark:border-slate-700"
          >
            {enlaces.map((enlace) => (
              <li key={enlace}>
                <a
                  href={`#${enlace.toLowerCase()}`}
                  className={`block ${clasesEnlace}`}
                >
                  {enlace}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </section>
  )
}
