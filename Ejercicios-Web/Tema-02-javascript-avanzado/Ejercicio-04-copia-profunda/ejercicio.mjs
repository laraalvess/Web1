// Ejercicio 4 · Copia profunda
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const config = {
  tema: "oscuro",
  idioma: "es",
  notificaciones: { email: true, push: false }, // objeto anidado
};

const copiaSpread = { ...config };
const copiaProfunda = structuredClone(config);

copiaSpread.notificaciones.push = true;     // ¡modifica también config!
copiaProfunda.notificaciones.email = false; // solo modifica la copia

console.log("config:        ", config.notificaciones);        // { email: true, push: true }
console.log("copiaSpread:   ", copiaSpread.notificaciones);   // { email: true, push: true }
console.log("copiaProfunda: ", copiaProfunda.notificaciones); // { email: false, push: false }

console.log(
  "¿spread y original comparten el objeto anidado?",
  copiaSpread.notificaciones === config.notificaciones // true
);
console.log(
  "Explicación: el spread hace una copia SUPERFICIAL. Copia el primer nivel, pero " +
    "`notificaciones` es una referencia, así que copia y original apuntan al mismo objeto " +
    "anidado. structuredClone hace una copia PROFUNDA: duplica también los objetos " +
    "anidados, por eso sus cambios no afectan al original."
);
