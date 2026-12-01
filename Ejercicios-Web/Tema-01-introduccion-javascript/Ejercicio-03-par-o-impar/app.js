"use strict";

// Ejercicio 3 · Par o impar
// Alumna: Lara Alves

const numero = 7; // cambia este valor para probar otros números

// Un número es par si el resto de dividirlo entre 2 es 0.
const resultado = numero % 2 === 0 ? "par" : "impar";

console.log(`${numero} es ${resultado}`);
