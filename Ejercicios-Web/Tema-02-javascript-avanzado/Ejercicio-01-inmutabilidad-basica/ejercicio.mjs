// Ejercicio 1 · Inmutabilidad básica
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const notas = [7, 4, 9, 2];

// toSorted devuelve un array NUEVO; sort() ordenaría (mutaría) el propio `notas`.
const notasOrdenadas = notas.toSorted((a, b) => b - a);

console.log("Ordenadas:", notasOrdenadas); // [9, 7, 4, 2]
console.log("Original: ", notas);          // [7, 4, 9, 2] → intacto
