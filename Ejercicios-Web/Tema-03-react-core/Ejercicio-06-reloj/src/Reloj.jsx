// Ejercicio 6 · Reloj con useEffect — componente Reloj
import { useEffect, useState } from 'react'

export default function Reloj() {
  const [hora, setHora] = useState(() => new Date())

  useEffect(() => {
    // setInterval es un sistema externo a React: por eso va en un efecto.
    console.log('Reloj montado: intervalo iniciado')
    const id = setInterval(() => setHora(new Date()), 1000)

    // Limpieza: React la ejecuta al desmontar el componente. Sin ella el
    // intervalo seguiría vivo, intentando actualizar un componente que ya no
    // existe (fuga de memoria).
    return () => {
      clearInterval(id)
      console.log('Reloj desmontado: intervalo limpiado')
    }
  }, []) // [] → el efecto solo se ejecuta al montar (y limpia al desmontar)

  return <p className="grande">{hora.toLocaleTimeString('es-ES')}</p>
}
