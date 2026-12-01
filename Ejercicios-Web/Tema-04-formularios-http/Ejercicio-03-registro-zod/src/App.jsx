// Ejercicio 03 · Registro validado con Zod
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { esquemaRegistro, valoresInicialesRegistro } from "./schemas/registro";

// Ejercicio 3: el registro de la unidad validado con Zod, con edad y contraseñas cruzadas.
function App() {
  const [registrado, setRegistrado] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaRegistro), // las reglas viven en el esquema
    defaultValues: valoresInicialesRegistro,
  });

  async function onSubmit(datos) {
    // Aquí llegan los datos ya validados y transformados (edad es un number).
    await new Promise((resolver) => setTimeout(resolver, 800));
    setRegistrado(datos);
  }

  return (
    <section>
      <h1>Registro validado con Zod</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>
          Nombre
          <input {...register("nombre")} />
        </label>
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}

        <label>
          Email
          <input type="email" {...register("email")} />
        </label>
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>
          Edad
          <input type="number" inputMode="numeric" {...register("edad")} />
        </label>
        {errors.edad && <p className="error">{errors.edad.message}</p>}

        <label>
          Contraseña
          {/* deps: al cambiar password se revalida también "repetir" */}
          <input type="password" {...register("password", { deps: ["repetir"] })} />
        </label>
        {errors.password && <p className="error">{errors.password.message}</p>}

        <label>
          Repetir contraseña
          <input type="password" {...register("repetir")} />
        </label>
        {errors.repetir && <p className="error">{errors.repetir.message}</p>}

        <label className="en-linea">
          <input type="checkbox" {...register("aceptaTerminos")} />
          Acepto los términos
        </label>
        {errors.aceptaTerminos && (
          <p className="error">{errors.aceptaTerminos.message}</p>
        )}

        <button disabled={isSubmitting}>
          {isSubmitting ? "Registrando…" : "Crear cuenta"}
        </button>
      </form>
      {registrado && (
        <p className="ok">
          Cuenta creada para {registrado.nombre} ({registrado.edad} años)
        </p>
      )}
    </section>
  );
}

export default App;
