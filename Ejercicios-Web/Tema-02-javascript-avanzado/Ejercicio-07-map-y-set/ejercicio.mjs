// Ejercicio 7 · Map y Set
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const palabras = ["sol", "luna", "sol", "mar", "luna", "sol", "cielo"];

// Map: palabra → número de apariciones
const frecuencias = new Map();
for (const palabra of palabras) {
  frecuencias.set(palabra, (frecuencias.get(palabra) ?? 0) + 1);
}
console.log("Frecuencias:", frecuencias);
// Map { "sol" → 3, "luna" → 2, "mar" → 1, "cielo" → 1 }

// Set: no admite duplicados, así que se queda con una de cada
const unicas = new Set(palabras);
console.log("Únicas:", [...unicas]); // ["sol", "luna", "mar", "cielo"]
