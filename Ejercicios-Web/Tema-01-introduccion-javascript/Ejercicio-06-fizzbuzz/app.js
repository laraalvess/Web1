"use strict";

// Ejercicio 6 · FizzBuzz
// Alumna: Lara Alves

for (let i = 1; i <= 30; i++) {
  // El caso "de ambos" (múltiplo de 15) se comprueba primero:
  // si fuera al final, el `if` del 3 lo capturaría antes y nunca se llegaría a él.
  if (i % 15 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
