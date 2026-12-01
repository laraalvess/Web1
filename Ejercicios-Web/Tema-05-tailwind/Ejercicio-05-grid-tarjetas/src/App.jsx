// Ejercicio 05 · Grid de tarjetas
// Alumna: Lara Alves
import CabeceraEjercicio from './components/CabeceraEjercicio'
import TarjetaProducto from './components/TarjetaProducto'
import { productos } from './data/productos'

export default function App() {
  return (
    <section>
      <CabeceraEjercicio numero={5} titulo="Grid de tarjetas">
        1 columna en móvil, 2 desde md y 4 desde lg, con gap-6.
      </CabeceraEjercicio>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {productos.map((producto) => (
          <TarjetaProducto key={producto.id} {...producto} />
        ))}
      </div>
    </section>
  )
}
