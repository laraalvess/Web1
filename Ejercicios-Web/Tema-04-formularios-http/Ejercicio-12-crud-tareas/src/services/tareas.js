import { z } from "zod";

// Capa de servicios de tareas: separada de los componentes en su propio módulo.
// La URL base sale de .env, así cambia entre desarrollo y producción sin tocar código.
// Recuerda: todo lo que empieza por VITE_ acaba visible en el bundle; nada de secretos.
const API_URL = import.meta.env.VITE_API_URL;

const esquemaTarea = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
  userId: z.number(),
});

// Función auxiliar: comprueba response.ok y lanza un error con mensaje útil.
async function peticion(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al llamar a ${ruta}`);
  }
  return respuesta.json();
}

export async function obtenerTareas({ signal } = {}) {
  // Limitamos a 10 para que la lista sea manejable.
  const datos = await peticion("/todos?_limit=10", { signal });
  return z.array(esquemaTarea).parse(datos); // validamos lo que responde el API
}

export async function crearTarea({ title }) {
  const datos = await peticion("/todos", {
    method: "POST",
    body: JSON.stringify({ title, completed: false, userId: 1 }),
  });
  return esquemaTarea.parse(datos);
}

export async function borrarTarea(id) {
  await peticion(`/todos/${id}`, { method: "DELETE" });
  return id;
}
