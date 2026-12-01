// Título y enunciado breve de cada ejercicio
export default function CabeceraEjercicio({ numero, titulo, children }) {
  return (
    <header className="mb-8 space-y-2">
      <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
        Ejercicio {numero}
      </p>
      <h1 className="text-3xl font-bold">{titulo}</h1>
      {children && (
        <p className="max-w-prose text-slate-600 dark:text-slate-400">
          {children}
        </p>
      )}
    </header>
  )
}
