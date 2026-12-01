// Ejercicio 5 · Filtro derivado (sin estado redundante)
// Alumna: Lara Alves
import { useState } from 'react'

// Parte del ejercicio 4 y añade un campo de búsqueda.
const TAREAS_INICIALES = [
  { id: crypto.randomUUID(), texto: 'Repasar props y estado', hecha: true },
  { id: crypto.randomUUID(), texto: 'Hacer los ejercicios de React', hecha: false },
  { id: crypto.randomUUID(), texto: 'Leer la documentación de Vite', hecha: false },
]

export default function App() {
  const [tareas, setTareas] = useState(TAREAS_INICIALES)
  const [texto, setTexto] = useState('')
  const [busqueda, setBusqueda] = useState('')

  // La lista filtrada NO va en el estado: se deriva de `tareas` y `busqueda`.
  // Se recalcula en cada render, así nunca puede quedar desincronizada
  // (si estuviera en estado habría que actualizarla a mano al añadir,
  // borrar o marcar tareas).
  const consulta = busqueda.trim().toLowerCase()
  const tareasFiltradas = tareas.filter((t) =>
    t.texto.toLowerCase().includes(consulta),
  )

  function anadir(e) {
    e.preventDefault()
    const limpio = texto.trim()
    if (!limpio) return
    setTareas([...tareas, { id: crypto.randomUUID(), texto: limpio, hecha: false }])
    setTexto('')
  }

  function alternar(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id))
  }

  return (
    <main>
      <h1>Ejercicio 05 · Filtro derivado (sin estado redundante)</h1>
      <form onSubmit={anadir}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="submit">Añadir</button>
      </form>
      <input
        type="search"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar…"
      />
      <p className="nota">
        Mostrando {tareasFiltradas.length} de {tareas.length}
      </p>
      <ul className="lista">
        {tareasFiltradas.map((t) => (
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
