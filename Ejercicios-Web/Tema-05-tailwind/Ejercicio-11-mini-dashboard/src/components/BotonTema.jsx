import { useModoOscuro } from '../hooks/useModoOscuro'
import BotonIcono from './BotonIcono'
import { IconoLuna, IconoSol } from './Iconos'

// Alterna la clase dark en <html>; aria-pressed indica si está activo
export default function BotonTema({ className }) {
  const [oscuro, alternar] = useModoOscuro()

  return (
    <BotonIcono
      etiqueta="Modo oscuro"
      aria-pressed={oscuro}
      onClick={alternar}
      className={className}
    >
      {oscuro ? <IconoSol /> : <IconoLuna />}
    </BotonIcono>
  )
}
