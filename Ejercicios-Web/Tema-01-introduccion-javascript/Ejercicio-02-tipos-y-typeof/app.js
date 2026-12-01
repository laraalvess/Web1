"use strict";

// Ejercicio 2 · Tipos y typeof
// Alumna: Lara Alves

const texto = "hola";          // string
const numero = 42;             // number
const booleano = true;         // boolean
let sinDefinir;                // undefined
const nulo = null;             // null
const simbolo = Symbol("id");  // symbol
const enorme = 123n;           // bigint

console.log(texto, typeof texto);           // "string"
console.log(numero, typeof numero);         // "number"
console.log(booleano, typeof booleano);     // "boolean"
console.log(sinDefinir, typeof sinDefinir); // "undefined"
console.log(nulo, typeof nulo);             // "object"  (!)
console.log(simbolo, typeof simbolo);       // "symbol"
console.log(enorme, typeof enorme);         // "bigint"

// ¿Por qué typeof null es "object"?
// Es un error histórico de la primera versión de JavaScript (1995). Los valores se
// guardaban con una etiqueta de tipo y la de los objetos era 0; null se representaba
// como el puntero nulo (todo ceros), así que typeof lo leía como un objeto.
// No se ha corregido porque rompería webs existentes. Para comprobar si algo es null
// hay que usar la comparación estricta: valor === null.
