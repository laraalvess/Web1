// Ejercicio 10 · Combinadores de promesas
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const tareaRapida = () =>
  new Promise((resolve) => setTimeout(() => resolve("rápida ✔"), 100));

const tareaQueFalla = () =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("media ✘")), 200));

const tareaLenta = () =>
  new Promise((resolve) => setTimeout(() => resolve("lenta ✔"), 300));

// Promise.all: espera a todas, pero si UNA rechaza, rechaza entera con ese error
// (en cuanto falla, a los 200 ms) y se pierden los resultados de las demás.
try {
  const resultados = await Promise.all([tareaRapida(), tareaQueFalla(), tareaLenta()]);
  console.log("all →", resultados);
} catch (error) {
  console.log("all → rechaza:", error.message);
}

// Promise.allSettled: nunca rechaza; espera a todas y devuelve el estado de cada una.
const estados = await Promise.allSettled([tareaRapida(), tareaQueFalla(), tareaLenta()]);
console.log(
  "allSettled →",
  estados.map((e) => (e.status === "fulfilled" ? e.value : `rechazada: ${e.reason.message}`))
);

// Promise.race: se queda con la PRIMERA que termine, sea éxito o error.
// Aquí gana la rápida (100 ms), así que el fallo (200 ms) no le afecta.
const ganadora = await Promise.race([tareaRapida(), tareaQueFalla(), tareaLenta()]);
console.log("race (gana la rápida) →", ganadora);

// Si la primera en terminar es la que falla, race rechaza.
try {
  await Promise.race([tareaQueFalla(), tareaLenta()]);
} catch (error) {
  console.log("race (gana la que falla) → rechaza:", error.message);
}
