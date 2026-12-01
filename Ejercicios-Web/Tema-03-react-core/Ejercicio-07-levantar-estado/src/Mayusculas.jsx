// Ejercicio 7 · Levantar el estado — componente Mayusculas
// Hermano 2: solo lee el valor que le pasa el padre.
export default function Mayusculas({ valor }) {
  return <p className="grande">{valor.toUpperCase()}</p>
}
