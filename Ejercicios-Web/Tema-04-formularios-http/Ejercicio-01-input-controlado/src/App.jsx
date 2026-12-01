// Ejercicio 01 · Input controlado básico
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";

// Ejercicio 1: input controlado. React es la fuente de verdad del valor.
function App() {
  const [texto, setTexto] = useState("");

  return (
    <section>
      <h1>Input controlado básico</h1>
      <label htmlFor="ej1-texto">Escribe algo</label>
      <input
        id="ej1-texto"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      {/* Valores derivados: se calculan en el render, no se guardan en estado */}
      <p>Caracteres: {texto.length}</p>
      <p>En mayúsculas: {texto.toUpperCase()}</p>
    </section>
  );
}

export default App;
