const CLAVE = "tema";
const raiz = document.documentElement;
const boton = document.querySelector("#tema-boton");

function aplicar(oscuro) {
  raiz.classList.toggle("dark", oscuro);
  boton.setAttribute("aria-pressed", String(oscuro));
  boton.textContent = oscuro ? "☀️ Claro" : "🌙 Oscuro";
}

function leerGuardado() {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

export function iniciarTema() {
  // Primero lo que eligió el usuario; si no hay nada, el tema del sistema.
  const guardado = leerGuardado();
  const sistemaOscuro = matchMedia("(prefers-color-scheme: dark)").matches;
  aplicar(guardado ? guardado === "oscuro" : sistemaOscuro);

  boton.addEventListener("click", () => {
    const oscuro = !raiz.classList.contains("dark");
    aplicar(oscuro);
    try {
      localStorage.setItem(CLAVE, oscuro ? "oscuro" : "claro");
    } catch {
      // Sin almacenamiento: el tema solo dura hasta recargar.
    }
  });
}
