"use client"; // Usa onClick, localStorage y document: solo existen en el navegador.

import { useEffect } from "react";

// Botón 🌓 de la cabecera: cambia entre modo claro y oscuro.
// Si la persona nunca lo ha pulsado, la web sigue el modo de su sistema (CSS).
// Al pulsarlo guardamos su elección en localStorage para la próxima visita.
export default function BotonTema() {
  // Al cargar, aplicamos la elección guardada (si la hay).
  useEffect(() => {
    try {
      const guardado = localStorage.getItem("tema");
      if (guardado === "claro" || guardado === "oscuro") {
        document.documentElement.dataset.tema = guardado;
      }
    } catch {
      // Si el navegador bloquea localStorage, simplemente seguimos el modo del sistema.
    }
  }, []);

  function cambiarTema() {
    const html = document.documentElement;
    const sistemaClaro = window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
    const ahoraEsOscuro = html.dataset.tema ? html.dataset.tema === "oscuro" : !sistemaClaro;
    const nuevo = ahoraEsOscuro ? "claro" : "oscuro";
    html.dataset.tema = nuevo; // el CSS cambia los colores según data-tema
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      // Sin localStorage el cambio funciona igual, solo que no se recuerda.
    }
  }

  return (
    <button
      className="boton-tema"
      onClick={cambiarTema}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Modo claro / oscuro"
    >
      🌓
    </button>
  );
}
