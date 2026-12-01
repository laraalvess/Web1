// Ejercicio 6 · Clases y herencia
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

class Figura {
  area() {
    throw new Error("Método area() no implementado");
  }
}

class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  area() {
    return Math.PI * this.radio ** 2;
  }
}

class Rectangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area() {
    return this.base * this.altura;
  }
}

const figuras = [new Circulo(1), new Rectangulo(2, 3), new Circulo(2.5)];
const areaTotal = figuras.reduce((total, figura) => total + figura.area(), 0);

console.log("Área total:", areaTotal.toFixed(2)); // 28.78

// La clase base no sabe calcular su área:
try {
  new Figura().area();
} catch (error) {
  console.log("Error esperado:", error.message);
}
