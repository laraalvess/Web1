"use strict";

// Ejercicio 9 · DOM: cambiar texto
// Alumna: Lara Alves

const titulo = document.querySelector("#titulo");
const boton = document.querySelector("#btn-cambiar");

boton.addEventListener("click", () => {
  titulo.textContent = "¡Título cambiado desde JavaScript!";
  titulo.classList.add("destacado");
});
