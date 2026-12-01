// Ejercicio 02 · Login con React Hook Form (sin Zod)
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import { useForm } from "react-hook-form";

// Ejercicio 2: login con React Hook Form usando solo las reglas de register (sin Zod).
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  const [usuario, setUsuario] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: "", password: "" } });

  async function onSubmit(datos) {
    // Simulamos la llamada al servidor; mientras dura, isSubmitting es true.
    await new Promise((resolver) => setTimeout(resolver, 1000));
    setUsuario(datos.email);
  }

  return (
    <section>
      <h1>Login con React Hook Form (sin Zod)</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="ej2-email">Email</label>
        <input
          id="ej2-email"
          type="email"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: { value: PATRON_EMAIL, message: "Email no válido" },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label htmlFor="ej2-password">Contraseña</label>
        <input
          id="ej2-password"
          type="password"
          {...register("password", {
            required: "La contraseña es obligatoria",
            minLength: { value: 8, message: "Mínimo 8 caracteres" },
          })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <button disabled={isSubmitting}>
          {isSubmitting ? "Entrando…" : "Entrar"}
        </button>
      </form>
      {usuario && <p className="ok">Sesión iniciada como {usuario}</p>}
    </section>
  );
}

export default App;
