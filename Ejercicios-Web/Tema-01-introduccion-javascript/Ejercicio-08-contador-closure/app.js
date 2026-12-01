"use strict";

// Ejercicio 8 · Contador con closure
// Alumna: Lara Alves

function crearContador() {
  let cuenta = 0; // privada: desde fuera no se puede leer ni modificar

  // La función devuelta "recuerda" la variable cuenta (closure).
  return () => {
    cuenta++;
    return cuenta;
  };
}

const contadorA = crearContador();
const contadorB = crearContador();

console.log("A:", contadorA()); // 1
console.log("A:", contadorA()); // 2
console.log("A:", contadorA()); // 3
console.log("B:", contadorB()); // 1  → B tiene su propia variable cuenta
console.log("A:", contadorA()); // 4  → B no ha afectado a A

// Cada llamada a crearContador() crea un ámbito nuevo con su propia `cuenta`,
// por eso los dos contadores no comparten estado.
