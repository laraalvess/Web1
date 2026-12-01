import "./style.css";
import { crearMonedero } from "./monedero.ts";

const monedero = crearMonedero(50);

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <h1>Monedero (TypeScript)</h1>
  <p>Saldo: <strong id="saldo"></strong> €</p>
  <label>Cantidad <input id="cantidad" type="number" min="1" value="10" /></label>
  <div class="botones">
    <button id="ingresar" type="button">Ingresar</button>
    <button id="retirar" type="button">Retirar</button>
  </div>
  <p id="error" role="alert"></p>
`;

const saldo = document.querySelector<HTMLElement>("#saldo")!;
const cantidad = document.querySelector<HTMLInputElement>("#cantidad")!;
const error = document.querySelector<HTMLElement>("#error")!;

function pintar(): void {
  saldo.textContent = String(monedero.consultar());
}

function operar(accion: (n: number) => number): void {
  try {
    accion(cantidad.valueAsNumber);
    error.textContent = "";
  } catch (e) {
    error.textContent = e instanceof Error ? e.message : String(e);
  }
  pintar();
}

document.querySelector("#ingresar")!.addEventListener("click", () => operar(monedero.ingresar));
document.querySelector("#retirar")!.addEventListener("click", () => operar(monedero.retirar));

pintar();
