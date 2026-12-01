// Ejercicio 10 · Botón reutilizable con clsx + tailwind-merge
// Alumna: Lara Alves
import Boton from './components/Boton'
import CabeceraEjercicio from './components/CabeceraEjercicio'
import { cn } from './lib/cn'

// Ejemplo de cómo resuelve cn() un conflicto: gana la última clase
const base = 'rounded-lg px-4 py-2'
const extra = 'rounded-full px-8'

export default function App() {
  return (
    <section>
      <CabeceraEjercicio numero={10} titulo="Botón reutilizable con cn()">
        Componente Boton con prop variante y className sobrescribible gracias a
        clsx + tailwind-merge.
      </CabeceraEjercicio>

      <div className="space-y-8">
        <div>
          <h2 className="mb-3 text-xl font-semibold">Variantes</h2>
          <div className="flex flex-wrap gap-3">
            <Boton>Primario</Boton>
            <Boton variante="secundario">Secundario</Boton>
            <Boton variante="peligro">Peligro</Boton>
            <Boton disabled>Deshabilitado</Boton>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold">
            Sobrescribir con className
          </h2>
          <div className="flex flex-wrap gap-3">
            <Boton className="rounded-full px-8">Redondo y ancho</Boton>
            <Boton variante="secundario" className="py-3 text-base">
              Más grande
            </Boton>
            <Boton variante="peligro" className="w-full sm:w-auto">
              Ancho completo en móvil
            </Boton>
          </div>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <h2 className="mb-2 text-xl font-semibold">Qué hace cn()</h2>
          <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
            cn('{base}', '{extra}') → '{cn(base, extra)}'
          </p>
        </div>
      </div>
    </section>
  )
}
