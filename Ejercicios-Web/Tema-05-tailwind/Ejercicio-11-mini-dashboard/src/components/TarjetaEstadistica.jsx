import { cn } from '../lib/cn'

// Tarjeta de estadística del dashboard (ej. 11). La variación se comunica
// con signo y flecha además de con el color.
export default function TarjetaEstadistica({ titulo, valor, variacion }) {
  const sube = variacion >= 0

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
      <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">
        {titulo}
      </h3>
      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {valor}
      </p>
      <p
        className={cn(
          'mt-2 text-sm font-semibold',
          sube
            ? 'text-emerald-700 dark:text-emerald-400'
            : 'text-rose-700 dark:text-rose-400',
        )}
      >
        <span aria-hidden="true">{sube ? '▲' : '▼'}</span> {sube ? '+' : ''}
        {variacion} %{' '}
        <span className="font-normal text-slate-600 dark:text-slate-400">
          vs. mes anterior
        </span>
      </p>
    </article>
  )
}
