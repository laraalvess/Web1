// Ejercicio 7 · Levantar el estado — componente Entrada
// Hermano 1: componente controlado. Recibe el valor (padre → hijo) y avisa
// de los cambios con un callback (hijo → padre).
export default function Entrada({ valor, onCambio }) {
  return (
    <input
      value={valor}
      onChange={(e) => onCambio(e.target.value)}
      placeholder="Escribe algo…"
    />
  )
}
