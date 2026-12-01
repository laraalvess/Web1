// Ejercicio 2 · Pipeline funcional
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const productos = [
  { nombre: "Teclado", precio: 25, stock: 0 },
  { nombre: "Ratón", precio: 15, stock: 12 },
  { nombre: "Monitor", precio: 180, stock: 4 },
];

const nombresDisponibles = productos
  .filter((p) => p.stock > 0)                    // solo los que tienen stock
  .map((p) => p.nombre.toUpperCase())            // nombre en mayúsculas
  .toSorted((a, b) => a.localeCompare(b, "es")); // orden alfabético en español

console.log(nombresDisponibles); // ["MONITOR", "RATÓN"]
