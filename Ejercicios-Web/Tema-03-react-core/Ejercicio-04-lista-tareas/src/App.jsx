// Ejercicio 4 · Lista de tareas (inmutabilidad)
// Alumna: Lara Alves
import { useState } from 'react'

const TAREAS_INICIALES = [
  { id: crypto.randomUUID(), texto: 'Repasar props y estado', hecha: true },
  { id: crypto.randomUUID(), texto: 'Hacer los ejercicios de React', hecha: false },
]

export default function App() {
  const [tareas, setTareas] = useState(TAREAS_INICIALES)
  const [texto, setTexto] = useState('')

  function anadir(e) {
    e.preventDefault()
    const limpio = texto.trim()
    if (!limpio) return
    // Spread: creamos un array NUEVO en lugar de hacer tareas.push(...).
    // React compara referencias; si mutamos el mismo array no detecta el cambio.
    setTareas([...tareas, { id: crypto.randomUUID(), texto: limpio, hecha: false }])
    setTexto('')
  }

  function alternar(id) {
    // map: devuelve un array nuevo y, para la tarea cambiada, un objeto nuevo.
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  }

  function borrar(id) {
    // filter: devuelve un array nuevo sin la tarea borrada.
    setTareas(tareas.filter((t) => t.id !== id))
  }

  return (
    <main>
      <h1>Ejercicio 04 · Lista de tareas (inmutabilidad)</h1>
      <form onSubmit={anadir}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="submit">Añadir</button>
      </form>
      <ul className="lista">
        {tareas.map((t) => (
          // key estable: el id de la tarea. Con el índice, al borrar o
          // reordenar React podría asociar el estado al elemento equivocado.
          <li key={t.id} className={t.hecha ? 'hecha' : ''}>
            <span>{t.texto}</span>
            <button onClick={() => alternar(t.id)}>
              {t.hecha ? 'Desmarcar' : 'Hecha'}
            </button>
            <button onClick={() => borrar(t.id)}>Borrar</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
