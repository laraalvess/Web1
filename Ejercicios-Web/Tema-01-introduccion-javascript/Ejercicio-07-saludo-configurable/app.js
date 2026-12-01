"use strict";

// Ejercicio 7 · Saludo configurable
// Alumna: Lara Alves

const saludar = (nombre = "invitado") => `¡Hola, ${nombre}!`;

console.log(saludar());       // ¡Hola, invitado!  → usa el valor por defecto
console.log(saludar("Lara")); // ¡Hola, Lara!
