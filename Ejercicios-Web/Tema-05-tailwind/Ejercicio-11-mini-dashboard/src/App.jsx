// Ejercicio 11 · Mini dashboard (reto)
// Alumna: Lara Alves
import Boton from './components/Boton'
import BotonIcono from './components/BotonIcono'
import BotonTema from './components/BotonTema'
import { IconoCampana } from './components/Iconos'
import TarjetaEstadistica from './components/TarjetaEstadistica'
import { cn } from './lib/cn'

const estadisticas = [
  { titulo: 'Ingresos', valor: '24.580 €', variacion: 12.4 },
  { titulo: 'Pedidos', valor: '1.284', variacion: 8.1 },
  { titulo: 'Clientes nuevos', valor: '312', variacion: -3.6 },
  { titulo: 'Ticket medio', valor: '19,14 €', variacion: 2.2 },
]

const pedidos = [
  { id: 'PD-1042', cliente: 'Ana Torres', total: '129,90 €', estado: 'Pagado' },
  {
    id: 'PD-1041',
    cliente: 'Luis Gómez',
    total: '45,00 €',
    estado: 'Pendiente',
  },
  { id: 'PD-1040', cliente: 'Marta Ruiz', total: '349,00 €', estado: 'Pagado' },
  {
    id: 'PD-1039',
    cliente: 'Jorge Peña',
    total: '19,90 €',
    estado: 'Cancelado',
  },
  { id: 'PD-1038', cliente: 'Sara Díaz', total: '89,50 €', estado: 'Pagado' },
]

// El estado se lee en el texto; el color solo lo acompaña
const coloresEstado = {
  Pagado:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100',
  Pendiente:
    'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100',
  Cancelado: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-100',
}

export default function App() {
  return (
    <section className="rounded-xl bg-slate-50 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      {/* Cabecera fija: se queda arriba al hacer scroll */}
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 rounded-t-xl border-b border-slate-200 bg-white/90 px-4 py-2 backdrop-blur sm:px-6 dark:border-slate-700 dark:bg-slate-900/90">
        <div>
          <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            Ejercicio 11
          </p>
          <h1 className="text-xl font-bold">Panel de ventas</h1>
        </div>
        <div className="flex items-center gap-2">
          <BotonIcono etiqueta="Notificaciones">
            <IconoCampana />
          </BotonIcono>
          <BotonTema />
        </div>
      </header>

      <div className="space-y-10 p-4 sm:p-6">
        <section aria-labelledby="titulo-resumen">
          <h2 id="titulo-resumen" className="mb-4 text-lg font-semibold">
            Resumen del mes
          </h2>
          {/* Rejilla responsiva: 1, 2 y 4 columnas */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {estadisticas.map((estadistica) => (
              <TarjetaEstadistica key={estadistica.titulo} {...estadistica} />
            ))}
          </div>
        </section>

        <section aria-labelledby="titulo-pedidos">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="titulo-pedidos" className="text-lg font-semibold">
              Últimos pedidos
            </h2>
            <Boton variante="secundario">Ver todos</Boton>
          </div>

          <ul className="divide-y divide-slate-200 rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:divide-slate-700 dark:bg-slate-800 dark:ring-slate-700">
            {pedidos.map(({ id, cliente, total, estado }) => (
              <li
                key={id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div>
                  <p className="font-medium">{cliente}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {id}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-xs font-semibold',
                      coloresEstado[estado],
                    )}
                  >
                    {estado}
                  </span>
                  <span className="w-20 text-right font-semibold tabular-nums">
                    {total}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-wrap gap-3">
          <h2 className="sr-only">Acciones</h2>
          <Boton>Nuevo producto</Boton>
          <Boton variante="secundario">Exportar informe</Boton>
          <Boton variante="peligro">Cerrar caja</Boton>
        </section>
      </div>
    </section>
  )
}
