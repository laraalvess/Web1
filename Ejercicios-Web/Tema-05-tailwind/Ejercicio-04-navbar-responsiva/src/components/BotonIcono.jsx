import { cn } from '../lib/cn'

// Botón que solo muestra un icono: la etiqueta va en sr-only para el lector
// de pantalla. size-11 = 44 px, el tamaño mínimo recomendado para tocar.
export default function BotonIcono({
  etiqueta,
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-hidden dark:text-gray-300 dark:hover:bg-gray-700 dark:focus-visible:ring-indigo-400',
        className,
      )}
      {...props}
    >
      {children}
      <span className="sr-only">{etiqueta}</span>
    </button>
  )
}
