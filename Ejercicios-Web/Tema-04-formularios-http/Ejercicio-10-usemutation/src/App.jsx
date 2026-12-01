// Ejercicio 10 · useMutation + invalidación
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { crearPost, obtenerPosts } from "./services/posts";

// Ejercicio 10: crear un post con useMutation e invalidar la query ["posts"].
const esquemaNuevoPost = z.object({
  title: z.string().trim().min(3, "El título es demasiado corto"),
  body: z.string().trim().min(10, "El contenido es demasiado corto"),
});

function App() {
  const queryClient = useQueryClient();
  const posts = useQuery({ queryKey: ["posts"], queryFn: obtenerPosts });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(esquemaNuevoPost),
    defaultValues: { title: "", body: "" },
  });

  const mutacion = useMutation({
    mutationFn: crearPost,
    onSuccess: () => {
      reset();
      // Marca ["posts"] como obsoleta y la vuelve a pedir.
      // JSONPlaceholder no guarda nada, así que la lista recargada no incluirá el nuevo
      // post; con un API real aparecería solo, sin tocar la caché a mano.
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  function onSubmit(datos) {
    mutacion.mutate({ ...datos, userId: 1 });
  }

  return (
    <section>
      <h1>useMutation + invalidación</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="ej10-title">Título</label>
        <input id="ej10-title" {...register("title")} />
        {errors.title && <p className="error">{errors.title.message}</p>}

        <label htmlFor="ej10-body">Contenido</label>
        <textarea id="ej10-body" rows={4} {...register("body")} />
        {errors.body && <p className="error">{errors.body.message}</p>}

        <button disabled={mutacion.isPending}>
          {mutacion.isPending ? "Publicando…" : "Publicar"}
        </button>
      </form>

      {mutacion.isError && (
        <p role="alert" className="error">
          {mutacion.error.message}
        </p>
      )}
      {mutacion.isSuccess && (
        <p role="status" className="ok">
          Post «{mutacion.data.title}» creado con id {mutacion.data.id}.
        </p>
      )}

      <h2>
        Últimos posts {posts.isFetching && <small>(actualizando…)</small>}
      </h2>
      {posts.isPending && <p>Cargando…</p>}
      {posts.isError && <p className="error">{posts.error.message}</p>}
      {posts.data && (
        <ul>
          {posts.data.slice(0, 5).map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default App;
