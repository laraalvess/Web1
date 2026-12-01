# Ejercicio 12 · Tu primer proyecto con Vite

**Alumna:** Lara Alves

## Enunciado

Crea un proyecto con `npm create vite@latest` (variante Vanilla + TypeScript), instala
dependencias y arráncalo con `npm run dev`. Identifica el `package.json`, los scripts
disponibles y por qué `node_modules/` no debe subirse al repositorio.

## Cómo se creó y cómo ejecutarlo

```powershell
npm create vite@latest ejercicio-12-primer-proyecto-vite -- --template vanilla-ts
```

```powershell
npm install
```

```powershell
npm run dev
```

## Respuesta

**`package.json`:** es el fichero que describe el proyecto: nombre, versión,
`"type": "module"` (usa módulos ES), los scripts y las dependencias. `vite` y `typescript`
están en `devDependencies` porque solo se usan para desarrollar y compilar, no en la web
final.

**Scripts disponibles:**

| Script | Qué hace |
|---|---|
| `npm run dev` | Arranca el servidor de desarrollo de Vite con recarga en caliente. |
| `npm run build` | Comprueba los tipos con `tsc` y genera la versión de producción optimizada en `dist/`. |
| `npm run preview` | Sirve en local la carpeta `dist/` para probar la build de producción. |

**Por qué `node_modules/` no se sube al repositorio:**
- Pesa mucho (miles de ficheros) y llenaría el repositorio.
- Se puede regenerar exactamente con `npm install` a partir de `package.json` y
  `package-lock.json`.
- Puede contener binarios que dependen del sistema operativo de cada persona.

Por eso está en `.gitignore`. Lo que sí se sube es `package-lock.json`, que fija las versiones
exactas para que todo el mundo instale lo mismo.
