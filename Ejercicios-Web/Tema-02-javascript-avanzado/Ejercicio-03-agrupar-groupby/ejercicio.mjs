// Ejercicio 3 · Agrupar con Object.groupBy
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

const alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 4.5 },
  { nombre: "Marta", nota: 5 },
  { nombre: "Pablo", nota: 3 },
];

// groupBy usa lo que devuelve la función como nombre del grupo.
const porResultado = Object.groupBy(alumnos, ({ nota }) =>
  nota >= 5 ? "aprobados" : "suspensos"
);

console.log(porResultado);
// { aprobados: [Ana, Marta], suspensos: [Luis, Pablo] }
