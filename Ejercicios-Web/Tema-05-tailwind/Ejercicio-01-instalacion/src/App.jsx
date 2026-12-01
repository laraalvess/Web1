// Ejercicio 01 · Instalación
// Alumna: Lara Alves
// Ej. 1: Tailwind v4 instalado con @tailwindcss/vite.
// El bg-slate-100 del <body> está en index.html y la configuración vive en
// src/index.css (@import "tailwindcss"): no hay tailwind.config.js.
export default function App() {
  return (
    <section className="space-y-6 py-12">
      <h1 className="text-center text-3xl font-bold">
        ¡Tailwind CSS v4 funcionando!
      </h1>

      <ul className="mx-auto max-w-md space-y-2 rounded-xl bg-white p-6 text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300">
        <li>
          Plugin: <code className="font-mono">@tailwindcss/vite</code> en
          vite.config.js
        </li>
        <li>
          CSS: <code className="font-mono">@import "tailwindcss";</code> en
          src/index.css
        </li>
        <li>
          Fondo de la página: <code className="font-mono">bg-slate-100</code> en
          el body
        </li>
        <li>
          <code className="font-mono">tailwind.config.js</code>: no existe
        </li>
      </ul>
    </section>
  )
}
