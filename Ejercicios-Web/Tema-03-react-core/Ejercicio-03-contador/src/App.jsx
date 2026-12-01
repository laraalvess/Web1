// Ejercicio 3 · Contador con función actualizadora
// Alumna: Lara Alves
import { useState } from 'react'

export default function App() {
  const [cuenta, setCuenta] = useState(0)

  function sumarTres() {
    // ¿Por qué NO funcionaría setCuenta(cuenta + 1) tres veces?
    // `cuenta` es una constante con el valor de ESTE render (una "foto" del
    // estado). Las tres llamadas harían setCuenta(0 + 1): React encola tres
    // veces "pon 1" y el resultado final es 1, no 3. El estado no cambia
    // hasta el siguiente render.
    //
    // Con la función actualizadora, React encola funciones y las aplica en
    // orden, pasando a cada una el resultado de la anterior: 0 → 1 → 2 → 3.
    setCuenta((c) => c + 1)
    setCuenta((c) => c + 1)
    setCuenta((c) => c + 1)
  }

  return (
    <main>
      <h1>Ejercicio 03 · Contador con función actualizadora</h1>
      <p className="grande">{cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
      <button onClick={() => setCuenta(0)}>Reiniciar</button>
    </main>
  )
}
