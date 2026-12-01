// Ejercicio 12 · Tu primer proyecto con Vite
// Alumna: Lara Alves
// Proyecto creado con: npm create vite@latest -- --template vanilla-ts

import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;

let clics = 0;

app.innerHTML = `
  <h1>Mi primer proyecto con Vite</h1>
  <p>Vanilla + TypeScript, arrancado con <code>npm run dev</code>.</p>
  <button id="boton" type="button">Clics: 0</button>
`;

const boton = document.querySelector<HTMLButtonElement>("#boton")!;

boton.addEventListener("click", () => {
  clics++;
  boton.textContent = `Clics: ${clics}`;
});
