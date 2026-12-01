// Ejercicio 8 · Asincronía y orden
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

// PREDICCIÓN (antes de ejecutar): A, D, C, B

console.log("A");

setTimeout(() => console.log("B"), 0);          // macrotarea

Promise.resolve().then(() => console.log("C")); // microtarea

console.log("D");

// RESULTADO REAL: A, D, C, B  → la predicción se cumple.
//
// EXPLICACIÓN con el event loop:
// 1. "A" y "D" son síncronos: se ejecutan directamente en la call stack, en orden.
// 2. setTimeout(…, 0) no se ejecuta ya: su callback va a la cola de MACROtareas.
// 3. El .then de la promesa resuelta va a la cola de MICROtareas.
// 4. Cuando la call stack se vacía, el event loop vacía primero TODAS las
//    microtareas ("C") y solo después toma UNA macrotarea ("B").
//    Por eso la promesa sale antes aunque el timeout sea 0.
