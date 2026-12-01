"use strict";

// Ejercicio 10 · DOM: contador interactivo
// Alumna: Lara Alves

const valor = document.querySelector("#valor");
const botonMas = document.querySelector("#btn-mas");
const botonMenos = document.querySelector("#btn-menos");

let contador = 0;

function pintar() {
  valor.textContent = contador;
}

botonMas.addEventListener("click", () => {
  contador++;
  pintar();
});

botonMenos.addEventListener("click", () => {
  contador--;
  pintar();
});
