// Ejercicio 8 · Tema con useContext
// Alumna: Lara Alves
import { createContext, useContext, useState } from 'react'

// El contexto comparte el tema con todo el subárbol sin pasarlo prop a prop.
// Guardamos el tema y la función para cambiarlo, así cualquier descendiente
// puede leerlo y también alternarlo.
const TemaContext = createContext({ tema: 'claro', alternarTema: () => {} })

export default function App() {
  const [tema, setTema] = useState('claro')
  const alternarTema = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'))

  // React 19: <TemaContext> funciona directamente como proveedor
  // (antes había que escribir <TemaContext.Provider>).
  return (
    <TemaContext value={{ tema, alternarTema }}>
      <main>
        <h1>Ejercicio 08 · Tema con useContext</h1>
        <Pagina />
      </main>
    </TemaContext>
  )
}

// Hijo: componente intermedio. NO recibe ni reenvía el tema por props;
// ahí está la ventaja frente al prop drilling.
function Pagina() {
  return (
    <div>
      <SelectorTema />
      <Panel />
    </div>
  )
}

// Nieto: lee el tema directamente del contexto.
function Panel() {
  const { tema } = useContext(TemaContext)
  return (
    <div className={`panel panel-${tema}`}>
      Soy un componente nieto y estoy en tema <strong>{tema}</strong>.
    </div>
  )
}

// Otro nieto: usa la función del contexto para cambiar el tema.
function SelectorTema() {
  const { tema, alternarTema } = useContext(TemaContext)
  return (
    <button onClick={alternarTema}>
      Cambiar a {tema === 'claro' ? 'oscuro' : 'claro'}
    </button>
  )
}
