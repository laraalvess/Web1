// Ejercicio 13 · De JavaScript a TypeScript
// Alumna: Lara Alves
// Es el monedero del ejercicio 5 con tipos: parámetros, valor de retorno e interface.

export interface Monedero {
  ingresar(n: number): number;
  retirar(n: number): number;
  consultar(): number;
}

export function crearMonedero(saldoInicial: number = 0): Monedero {
  let saldo: number = saldoInicial;

  return {
    ingresar(n: number): number {
      if (n <= 0) throw new Error("La cantidad a ingresar debe ser positiva");
      saldo += n;
      return saldo;
    },
    retirar(n: number): number {
      if (n <= 0) throw new Error("La cantidad a retirar debe ser positiva");
      if (n > saldo) throw new Error(`Saldo insuficiente (saldo actual: ${saldo})`);
      saldo -= n;
      return saldo;
    },
    consultar(): number {
      return saldo;
    },
  };
}

// --- Errores de tipo provocados a propósito ---------------------------------
// Descomenta cualquiera de estas líneas: el editor las subraya en rojo y
// `npm run build` (que ejecuta `tsc`) falla.
//
// crearMonedero("50");
//   → Argument of type 'string' is not assignable to parameter of type 'number'.
//
// crearMonedero(50).saldo;
//   → Property 'saldo' does not exist on type 'Monedero'.
//
// const total: string = crearMonedero(50).consultar();
//   → Type 'number' is not assignable to type 'string'.
