import { cn } from '../lib/cn'

// Estilos de cada variante (ej. 10). Los colores pasan AA en claro y oscuro (ej. 9)
const variantes = {
  primario:
    'bg-indigo-600 text-white enabled:hover:bg-indigo-700 focus-visible:ring-indigo-600 dark:focus-visible:ring-indigo-400',
  secundario:
    'border border-gray-300 bg-white text-gray-900 enabled:hover:bg-gray-100 focus-visible:ring-indigo-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:enabled:hover:bg-gray-700 dark:focus-visible:ring-indigo-400',
  peligro:
    'bg-red-600 text-white enabled:hover:bg-red-700 focus-visible:ring-red-600 dark:focus-visible:ring-red-400',
}

export default function Boton({
  variante = 'primario',
  type = 'button',
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        // Base común: el className recibido va al final para poder sobrescribir
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-50',
        // Foco solo con teclado; el offset separa el anillo del propio botón
        'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:focus-visible:ring-offset-gray-900',
        variantes[variante],
        className,
      )}
      {...props}
    />
  )
}
