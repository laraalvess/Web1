// Ejercicio 10 · Refactor anti-efecto (reto)
// Alumna: Lara Alves
import { useEffect, useState } from 'react'

const PRECIOS_INICIALES = [12.5, 7, 3.25]

// ---------------------------------------------------------------------------
// ANTES: el total se calcula en un efecto y se guarda en otro estado.
// ---------------------------------------------------------------------------
// Problemas:
// 1. Estado redundante: `total` se puede deducir de `precios`; son dos
//    fuentes de verdad que hay que mantener sincronizadas a mano.
// 2. Render de más: al cambiar `precios`, React pinta primero con el total
//    VIEJO, después corre el efecto, llama a setTotal y vuelve a renderizar.
//    Durante un instante la pantalla muestra datos incoherentes.
// 3. Más código y más fácil equivocarse con las dependencias.
function TotalConEfecto({ precios }) {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    // El propio linter avisa de este antipatrón (set-state-in-effect); lo
    // desactivamos solo aquí porque es el ejemplo "antes" a propósito.
    // oxlint-disable-next-line react/set-state-in-effect
    setTotal(precios.reduce((suma, p) => suma + p, 0))
  }, [precios])

  return <p>Total (con efecto): {total.toFixed(2)} €</p>
}

// ---------------------------------------------------------------------------
// DESPUÉS: el total se calcula directamente durante el render.
// ---------------------------------------------------------------------------
// Justificación — "You Might Not Need an Effect" (react.dev):
// los efectos sirven para sincronizarse con sistemas EXTERNOS a React
// (red, temporizadores, el DOM...). Su idea clave, traducida: "cuando algo
// puede calcularse a partir de las props o el estado existentes, no lo
// pongas en el estado; calcúlalo durante el render". Así el código es más simple, más rápido (un solo
// render) y no puede desincronizarse.
// Si el cálculo fuera muy costoso, la herramienta sería useMemo, no un efecto.
function TotalDerivado({ precios }) {
  const total = precios.reduce((suma, p) => suma + p, 0)

  return <p>Total (derivado en el render): {total.toFixed(2)} €</p>
}

export default function App() {
  const [precios, setPrecios] = useState(PRECIOS_INICIALES)

  function anadirPrecio() {
    // Precio aleatorio entre 1 y 20, redondeado a céntimos.
    const nuevo = Math.round((1 + Math.random() * 19) * 100) / 100
    setPrecios([...precios, nuevo])
  }

  return (
    <main>
      <h1>Ejercicio 10 · Refactor anti-efecto (reto)</h1>
      <p>Precios: {precios.map((p) => p.toFixed(2)).join(' · ')}</p>
      <button onClick={anadirPrecio}>Añadir precio aleatorio</button>
      <button onClick={() => setPrecios([])}>Vaciar</button>
      {/* Ambas versiones muestran lo mismo; solo cambia cómo se calcula. */}
      <TotalConEfecto precios={precios} />
      <TotalDerivado precios={precios} />
    </main>
  )
}
