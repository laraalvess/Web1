"use strict";

// Ejercicio 11 · Preferencias con localStorage
// Alumna: Lara Alves

const CLAVE = "tema";
const boton = document.querySelector("#btn-tema");

// localStorage puede fallar (modo privado, almacenamiento bloqueado): lo protegemos.
function leerTema() {
  try {
    return localStorage.getItem(CLAVE) ?? "claro";
  } catch {
    return "claro";
  }
}

function guardarTema(tema) {
  try {
    localStorage.setItem(CLAVE, tema);
  } catch {
    // Si no se puede guardar, el cambio funciona igual pero no persistirá.
  }
}

function aplicarTema(tema) {
  document.body.classList.toggle("oscuro", tema === "oscuro");
  boton.textContent = tema === "oscuro" ? "Cambiar a tema claro" : "Cambiar a tema oscuro";
}

// Al cargar: aplicar la preferencia guardada.
aplicarTema(leerTema());

boton.addEventListener("click", () => {
  const nuevo = document.body.classList.contains("oscuro") ? "claro" : "oscuro";
  aplicarTema(nuevo);
  guardarTema(nuevo);
});
