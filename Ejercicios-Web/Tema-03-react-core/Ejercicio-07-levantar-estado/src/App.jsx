// Ejercicio 7 · Levantar el estado
// Alumna: Lara Alves
import { useState } from 'react'
import Entrada from './Entrada.jsx'
import Mayusculas from './Mayusculas.jsx'

// Los dos hermanos necesitan el mismo dato, así que el estado vive en el
// padre común (App), que es la única fuente de verdad.
export default function App() {
  const [texto, setTexto] = useState('')

  return (
    <main>
      <h1>Ejercicio 07 · Levantar el estado</h1>
      <Entrada valor={texto} onCambio={setTexto} />
      <Mayusculas valor={texto} />
    </main>
  )
}
