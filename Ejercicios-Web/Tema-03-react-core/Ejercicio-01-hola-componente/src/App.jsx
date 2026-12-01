// Ejercicio 1 · Hola componente
// Alumna: Lara Alves
// Saludo es un componente "puro": recibe la prop `nombre` y devuelve JSX.
// Desestructuramos las props en la firma para que se vea qué espera.
function Saludo({ nombre }) {
  return <p>Hola, {nombre}</p>
}

export default function App() {
  // El mismo componente se reutiliza tres veces con props distintas.
  return (
    <main>
      <h1>Ejercicio 01 · Hola componente</h1>
      <Saludo nombre="Ana" />
      <Saludo nombre="Luis" />
      <Saludo nombre="Marta" />
    </main>
  )
}
