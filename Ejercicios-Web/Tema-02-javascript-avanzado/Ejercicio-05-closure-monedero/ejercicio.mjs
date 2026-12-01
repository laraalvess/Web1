// Ejercicio 5 · Closure: monedero
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

function crearMonedero(saldoInicial = 0) {
  let saldo = saldoInicial; // privado: solo lo ven los métodos de abajo (closure)

  return {
    ingresar(n) {
      if (n <= 0) throw new Error("La cantidad a ingresar debe ser positiva");
      saldo += n;
      return saldo;
    },
    retirar(n) {
      if (n <= 0) throw new Error("La cantidad a retirar debe ser positiva");
      if (n > saldo) throw new Error(`Saldo insuficiente (saldo actual: ${saldo})`);
      saldo -= n;
      return saldo;
    },
    consultar() {
      return saldo;
    },
  };
}

const monedero = crearMonedero(50);
monedero.ingresar(25);
monedero.retirar(30);

console.log("Saldo:", monedero.consultar());    // 45
console.log("monedero.saldo:", monedero.saldo); // undefined → no accesible desde fuera

try {
  monedero.retirar(1000);
} catch (error) {
  console.log("Error esperado:", error.message);
}
