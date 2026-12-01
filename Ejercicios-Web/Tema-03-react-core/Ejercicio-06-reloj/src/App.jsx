// Ejercicio 6 · Reloj con useEffect
// Alumna: Lara Alves
import { useState } from 'react'
import Reloj from './Reloj.jsx'

export default function App() {
  const [visible, setVisible] = useState(true)

  return (
    <main>
      <h1>Ejercicio 06 · Reloj con useEffect</h1>
      <button onClick={() => setVisible((v) => !v)}>
        {visible ? 'Desmontar reloj' : 'Montar reloj'}
      </button>
      {visible && <Reloj />}
      <p className="nota">
        Abre la consola: verás un mensaje al montar y otro al desmontar. En
        desarrollo, StrictMode monta, desmonta y vuelve a montar una vez para
        comprobar que la limpieza es correcta, por eso aparecen dos mensajes
        de montaje al inicio.
      </p>
    </main>
  )
}
