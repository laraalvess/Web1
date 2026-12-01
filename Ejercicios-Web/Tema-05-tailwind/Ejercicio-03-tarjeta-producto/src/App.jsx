// Ejercicio 03 · Tarjeta de producto
// Alumna: Lara Alves
import CabeceraEjercicio from './components/CabeceraEjercicio'
import TarjetaProducto from './components/TarjetaProducto'
import { productos } from './data/productos'

export default function App() {
  const [producto] = productos

  return (
    <section>
      <CabeceraEjercicio numero={3} titulo="Tarjeta de producto">
        Imagen con object-cover, esquinas rounded-xl, sombra shadow-md y
        hover:shadow-2xl con transition.
      </CabeceraEjercicio>

      <div className="max-w-sm">
        <TarjetaProducto {...producto} />
      </div>
    </section>
  )
}
