// Ejercicio 2 · Tarjeta de perfil
// Alumna: Lara Alves
// `children` recibe lo que se escribe entre <Tarjeta> y </Tarjeta>,
// así la descripción puede ser cualquier JSX y no solo un string.
function Tarjeta({ nombre, rol, online = false, children }) {
  return (
    <article className="tarjeta">
      <h3>
        {nombre}
        {/* Renderizado condicional con &&: si online es false no se pinta nada.
            Usamos un booleano; con un número (p. ej. 0) && pintaría "0". */}
        {online && (
          <span className="en-linea">
            <span className="punto" aria-hidden="true" /> En línea
          </span>
        )}
      </h3>
      <p className="rol">{rol}</p>
      <div>{children}</div>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <h1>Ejercicio 02 · Tarjeta de perfil</h1>
      <Tarjeta nombre="Ana García" rol="Frontend" online>
        <p>Le encanta React y el CSS bien ordenado.</p>
      </Tarjeta>
      <Tarjeta nombre="Luis Pérez" rol="Backend" online={false}>
        <p>Trabaja con APIs REST y bases de datos.</p>
      </Tarjeta>
    </main>
  )
}
