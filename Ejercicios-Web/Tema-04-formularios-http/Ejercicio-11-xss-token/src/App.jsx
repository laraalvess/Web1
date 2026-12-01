// Ejercicio 11 · XSS y dónde vive el token
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import DOMPurify from "dompurify";

// Ejercicio 11: XSS. Texto "del usuario" con HTML malicioso dentro.
const BIO_MALICIOSA = '¡Hola! Soy Lara Alves, tengo 21 años. <img src=x onerror="alert(1)"> <b>Me gusta programar</b>';

// modo: "jsx" | "inseguro" | "saneado"
function Bio({ texto, modo }) {
  if (modo === "inseguro") {
    // ❌ El HTML se inyecta tal cual: el onerror de la imagen ejecuta alert(1).
    return <div className="bio" dangerouslySetInnerHTML={{ __html: texto }} />;
  }
  if (modo === "saneado") {
    // ✅ DOMPurify elimina los atributos y etiquetas peligrosos (onerror) y deja el <b>.
    return (
      <div
        className="bio"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(texto) }}
      />
    );
  }
  // ✅ JSX escapa lo que interpolas: se pinta el texto literal, etiquetas incluidas.
  return <p className="bio">{texto}</p>;
}

function App() {
  // La variante insegura va tras un botón para que el alert no salte al abrir el ejercicio.
  const [mostrarInsegura, setMostrarInsegura] = useState(false);

  return (
    <section>
      <h1>XSS: JSX, dangerouslySetInnerHTML y DOMPurify</h1>

      <h2>1) Interpolado con JSX (seguro)</h2>
      <Bio texto={BIO_MALICIOSA} modo="jsx" />

      <h2>2) dangerouslySetInnerHTML sin sanear (inseguro)</h2>
      {mostrarInsegura ? (
        <Bio texto={BIO_MALICIOSA} modo="inseguro" />
      ) : (
        <button onClick={() => setMostrarInsegura(true)}>
          Mostrar variante insegura (saltará un alert)
        </button>
      )}

      <h2>3) dangerouslySetInnerHTML saneado con DOMPurify (seguro)</h2>
      <Bio texto={BIO_MALICIOSA} modo="saneado" />
      <p className="ayuda">
        HTML resultante tras sanear: <code>{DOMPurify.sanitize(BIO_MALICIOSA)}</code>
      </p>
    </section>
  );
}

export default App;
