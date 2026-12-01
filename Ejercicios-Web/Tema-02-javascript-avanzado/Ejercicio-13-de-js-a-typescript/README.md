# Ejercicio 13 · De JavaScript a TypeScript

**Alumna:** Lara Alves

## Enunciado

Toma una función JS sencilla (por ejemplo, la del ejercicio 5 sobre el monedero) y añádele
tipos: anota parámetros, valor de retorno y define una `interface` para el objeto devuelto.
Provoca a propósito un error de tipo y observa cómo lo señala el editor.

## Cómo ejecutarlo

```powershell
npm install
```

```powershell
npm run dev
```

La página permite ingresar y retirar dinero del monedero. `npm run build` comprueba los tipos
con `tsc`.

## Ficheros

- `src/monedero.ts`: el monedero del ejercicio 5 con tipos y la `interface Monedero`.
- `src/main.ts`: una pequeña interfaz para usarlo desde el navegador.

## Error de tipo provocado

Al final de `src/monedero.ts` hay tres líneas comentadas. Al descomentar
`crearMonedero("50");` el editor la subraya en rojo y `npm run build` falla con:

```
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

En JavaScript ese código no avisaría: `"50" + 10` daría `"5010"` y el fallo aparecería en
ejecución. TypeScript lo detecta antes de ejecutar.
