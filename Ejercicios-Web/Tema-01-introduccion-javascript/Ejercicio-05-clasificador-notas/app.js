"use strict";

// Ejercicio 5 · Clasificador de notas
// Alumna: Lara Alves

function clasificarNota(nota) {
  if (typeof nota !== "number" || nota < 0 || nota > 10) {
    return "Nota no válida";
  }

  if (nota < 5) {
    return "Suspenso";
  } else if (nota < 7) {
    return "Aprobado";
  } else if (nota < 9) {
    return "Notable";
  } else {
    return "Sobresaliente";
  }
}

// Pruebas
console.log(3, "→", clasificarNota(3));     // Suspenso
console.log(5, "→", clasificarNota(5));     // Aprobado
console.log(6.9, "→", clasificarNota(6.9)); // Aprobado
console.log(7, "→", clasificarNota(7));     // Notable
console.log(9, "→", clasificarNota(9));     // Sobresaliente
console.log(10, "→", clasificarNota(10));   // Sobresaliente
console.log(11, "→", clasificarNota(11));   // Nota no válida
