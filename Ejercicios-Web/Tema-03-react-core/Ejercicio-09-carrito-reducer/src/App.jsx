// Ejercicio 9 · Reducer de carrito
// Alumna: Lara Alves
import { useReducer } from 'react'

const PRODUCTOS = [
  { id: 1, nombre: 'Camiseta', precio: 15 },
  { id: 2, nombre: 'Taza', precio: 8 },
  { id: 3, nombre: 'Pegatinas', precio: 3 },
]

// El reducer reúne en un solo sitio TODAS las formas de cambiar el carrito.
// Es una función pura: recibe el estado y una acción y devuelve un estado
// nuevo, sin mutar el anterior. Así la lógica se lee y se prueba aparte del
// componente, en lugar de repartirla entre varios useState y manejadores.
// Estado: array de líneas { id, nombre, precio, cantidad }.
function carritoReducer(carrito, accion) {
  switch (accion.tipo) {
    case 'anadir': {
      const existe = carrito.some((l) => l.id === accion.producto.id)
      if (existe) {
        return carrito.map((l) =>
          l.id === accion.producto.id ? { ...l, cantidad: l.cantidad + 1 } : l,
        )
      }
      return [...carrito, { ...accion.producto, cantidad: 1 }]
    }
    case 'quitar':
      // Resta una unidad y elimina la línea si llega a 0.
      return carrito
        .map((l) => (l.id === accion.id ? { ...l, cantidad: l.cantidad - 1 } : l))
        .filter((l) => l.cantidad > 0)
    case 'vaciar':
      return []
    default:
      throw new Error(`Acción desconocida: ${accion.tipo}`)
  }
}

export default function App() {
  const [carrito, dispatch] = useReducer(carritoReducer, [])

  // El total es un dato derivado: se calcula en el render, no se guarda.
  const total = carrito.reduce((suma, l) => suma + l.precio * l.cantidad, 0)

  return (
    <main>
      <h1>Ejercicio 09 · Reducer de carrito</h1>
      <h3>Productos</h3>
      <ul className="lista">
        {PRODUCTOS.map((p) => (
          <li key={p.id}>
            <span>
              {p.nombre} · {p.precio} €
            </span>
            <button onClick={() => dispatch({ tipo: 'anadir', producto: p })}>
              Añadir
            </button>
          </li>
        ))}
      </ul>

      <h3>Carrito</h3>
      {carrito.length === 0 ? (
        <p className="nota">El carrito está vacío.</p>
      ) : (
        <ul className="lista">
          {carrito.map((l) => (
            <li key={l.id}>
              <span>
                {l.nombre} × {l.cantidad}
              </span>
              <button onClick={() => dispatch({ tipo: 'quitar', id: l.id })}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>
        <strong>Total: {total} €</strong>
      </p>
      <button onClick={() => dispatch({ tipo: 'vaciar' })} disabled={carrito.length === 0}>
        Vaciar carrito
      </button>
    </main>
  )
}
