// Ejercicio 12 · (Integrador) Mini-app CRUD
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { borrarTarea, crearTarea, obtenerTareas } from "./services/tareas";

// Ejercicio 12 (integrador): mini-app CRUD de tareas.
//
// ⚠ JSONPlaceholder es un API de pruebas que NO persiste cambios: responde bien al
// POST y al DELETE, pero el siguiente GET devuelve siempre la lista original. Por eso,
// en onSuccess actualizamos la caché a mano con setQueryData (para que el cambio se vea)
// e invalidamos con refetchType: "none": la query queda marcada como obsoleta pero no se
// recarga en ese momento (si lo hiciera, el cambio desaparecería). En cuanto vuelva a
// pedirse (al volver a la pestaña o al recargar la página) verás otra vez la lista original:
// es lo esperado con un API que no guarda nada. Con un backend real
// bastaría con invalidateQueries({ queryKey: CLAVE_TAREAS }) y quitar el setQueryData.
const CLAVE_TAREAS = ["tareas"];

const esquemaTarea = z.object({
  title: z
    .string()
    .trim()
    .min(3, "La tarea debe tener al menos 3 caracteres")
    .max(100, "Máximo 100 caracteres"),
});

function App() {
  const queryClient = useQueryClient();

  const tareas = useQuery({ queryKey: CLAVE_TAREAS, queryFn: obtenerTareas });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(esquemaTarea),
    defaultValues: { title: "" },
  });

  const creacion = useMutation({
    mutationFn: crearTarea,
    onSuccess: (tareaCreada) => {
      reset();
      // JSONPlaceholder devuelve siempre id 201: generamos uno local para no repetir keys.
      const nueva = { ...tareaCreada, id: Date.now() };
      queryClient.setQueryData(CLAVE_TAREAS, (previas = []) => [nueva, ...previas]);
      queryClient.invalidateQueries({ queryKey: CLAVE_TAREAS, refetchType: "none" });
    },
  });

  const borrado = useMutation({
    mutationFn: borrarTarea,
    onSuccess: (idBorrado) => {
      queryClient.setQueryData(CLAVE_TAREAS, (previas = []) =>
        previas.filter((tarea) => tarea.id !== idBorrado),
      );
      queryClient.invalidateQueries({ queryKey: CLAVE_TAREAS, refetchType: "none" });
    },
  });

  function onSubmit(datos) {
    creacion.mutate(datos);
  }

  return (
    <section>
      <h1>Mini-app CRUD de tareas</h1>
      <p className="ayuda">
        API: <code>{import.meta.env.VITE_API_URL}</code>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="ej12-title">Nueva tarea</label>
        <input
          id="ej12-title"
          aria-invalid={errors.title ? "true" : "false"}
          aria-describedby={errors.title ? "ej12-error-title" : undefined}
          {...register("title")}
        />
        {errors.title && (
          <p id="ej12-error-title" role="alert" className="error">
            {errors.title.message}
          </p>
        )}
        <button disabled={creacion.isPending}>
          {creacion.isPending ? "Añadiendo…" : "Añadir"}
        </button>
      </form>

      {creacion.isError && (
        <p role="alert" className="error">
          {creacion.error.message}
        </p>
      )}
      {borrado.isError && (
        <p role="alert" className="error">
          {borrado.error.message}
        </p>
      )}

      {tareas.isPending && <p>Cargando tareas…</p>}
      {tareas.isError && <p className="error">Error: {tareas.error.message}</p>}
      {tareas.data && (
        <ul className="tareas">
          {tareas.data.map((tarea) => {
            const borrando = borrado.isPending && borrado.variables === tarea.id;
            return (
              <li key={tarea.id}>
                <span className={tarea.completed ? "completada" : undefined}>
                  {tarea.title}
                </span>
                <button
                  onClick={() => borrado.mutate(tarea.id)}
                  disabled={borrando}
                  aria-label={`Borrar tarea: ${tarea.title}`}
                >
                  {borrando ? "Borrando…" : "Borrar"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {tareas.data?.length === 0 && <p>No hay tareas.</p>}
    </section>
  );
}

export default App;
