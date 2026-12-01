"use strict";

// Ejercicio 11 · (Reto) Validación simple
// Alumna: Lara Alves

const input = document.querySelector("#email");
const mensaje = document.querySelector("#mensaje");

// El evento `input` salta con cada tecla, así el aviso se actualiza en tiempo real.
input.addEventListener("input", (evento) => {
  const texto = evento.target.value;

  if (texto === "") {
    mensaje.textContent = "";
    mensaje.className = "";
    return;
  }

  const esValido = texto.includes("@") && texto.includes(".");

  mensaje.textContent = esValido ? "✔ Formato válido" : "✘ Falta una @ o un punto";
  mensaje.className = esValido ? "valido" : "invalido";
});
