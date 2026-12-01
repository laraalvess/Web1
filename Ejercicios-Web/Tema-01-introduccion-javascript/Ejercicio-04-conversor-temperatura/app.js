"use strict";

// Ejercicio 4 · Conversor de temperatura
// Alumna: Lara Alves

function celsiusAFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

// Pruebas
console.log(`-40 °C = ${celsiusAFahrenheit(-40)} °F`); // -40
console.log(`0 °C = ${celsiusAFahrenheit(0)} °F`);     // 32
console.log(`37 °C = ${celsiusAFahrenheit(37)} °F`);   // 98.6
console.log(`100 °C = ${celsiusAFahrenheit(100)} °F`); // 212
