import { useState } from 'react'
import Boton from './Boton'
import BotonIcono from './BotonIcono'
import { IconoCorazon } from './Iconos'

const formatoPrecio = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

// Tarjeta del ej. 3, ya corregida tras la auditoría del ej. 9:
// tonos 600+ en claro y 300/400 en oscuro, foco visible y animación motion-safe.
export default function TarjetaProducto({
  imagen,
  alt = '',
  titulo,
  descripcion,
  precio,
  nuevo = false,
}) {
  const [favorito, setFavorito] = useState(false)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-2xl motion-safe:hover:-translate-y-1 dark:bg-gray-800">
      <div className="relative">
        <img
          src={imagen}
          alt={alt}
          width="600"
          height="400"
          loading="lazy"
          className="aspect-3/2 w-full object-cover"
        />

        {nuevo && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900 dark:text-amber-100">
            {/* Punto animado: solo late si el usuario no pidió reducir movimiento */}
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-amber-500 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-amber-500" />
            </span>
            Nuevo
          </span>
        )}

        {/* Botón de icono con texto sr-only; el corazón se rellena, no solo cambia de color */}
        <BotonIcono
          etiqueta={`Favorito: ${titulo}`}
          aria-pressed={favorito}
          onClick={() => setFavorito(!favorito)}
          className={
            favorito
              ? 'absolute top-2 right-2 bg-white text-rose-600 hover:bg-rose-50 dark:bg-gray-800 dark:text-rose-400 dark:hover:bg-gray-700'
              : 'absolute top-2 right-2 bg-white dark:bg-gray-800'
          }
        >
          <IconoCorazon relleno={favorito} />
        </BotonIcono>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {titulo}
        </h3>
        <p className="flex-1 text-sm text-gray-600 dark:text-gray-300">
          {descripcion}
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
            {formatoPrecio.format(precio)}
          </p>
          <Boton>Añadir</Boton>
        </div>
      </div>
    </article>
  )
}
