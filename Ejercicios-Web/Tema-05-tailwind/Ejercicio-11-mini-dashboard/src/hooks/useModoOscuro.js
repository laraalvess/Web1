import { useSyncExternalStore } from 'react'

// Observa la clase de <html> para que todos los botones de tema estén sincronizados
function suscribir(avisar) {
  const observador = new MutationObserver(avisar)
  observador.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
  return () => observador.disconnect()
}

const leerModo = () => document.documentElement.classList.contains('dark')

export function useModoOscuro() {
  const oscuro = useSyncExternalStore(suscribir, leerModo)
  const alternar = () => document.documentElement.classList.toggle('dark')
  return [oscuro, alternar]
}
