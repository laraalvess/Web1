// Ejercicio 06 · Auditoría de accesibilidad
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { esquemaRegistro, valoresInicialesRegistro } from "./schemas/registro";

// El registro del ejercicio 3, blindado para teclado y lectores de pantalla.
// Orden visual de los campos: lo usamos para llevar el foco al primer error.
const ORDEN_CAMPOS = ["nombre", "email", "edad", "password", "repetir", "aceptaTerminos"];

// Mensaje de error de campo: role="alert" para que se anuncie al aparecer.
function MensajeError({ campo, errors }) {
  if (!errors[campo]) return null;
  return (
    <p id={`ej6-error-${campo}`} role="alert" className="error">
      {errors[campo].message}
    </p>
  );
}

function App() {
  const [mensajeEstado, setMensajeEstado] = useState("");
  const {
    register,
    handleSubmit,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaRegistro),
    defaultValues: valoresInicialesRegistro,
    shouldFocusError: false, // el foco lo gestionamos nosotros con setFocus
  });

  // Atributos ARIA de cada campo, alimentados desde formState.errors.
  // "extra" permite encadenar un texto de ayuda permanente al id del error.
  function aria(campo, extra) {
    const ids = [extra, errors[campo] && `ej6-error-${campo}`].filter(Boolean);
    return {
      id: `ej6-${campo}`,
      "aria-invalid": errors[campo] ? "true" : "false",
      "aria-describedby": ids.length ? ids.join(" ") : undefined,
    };
  }

  async function onSubmit(datos) {
    setMensajeEstado("");
    await new Promise((resolver) => setTimeout(resolver, 800));
    reset();
    setMensajeEstado(`Cuenta creada para ${datos.nombre}.`);
  }

  // Envío con errores: foco al primer campo problemático en orden visual.
  function onInvalid(erroresEnvio) {
    setMensajeEstado("");
    const primero = ORDEN_CAMPOS.find((campo) => erroresEnvio[campo]);
    if (primero) setFocus(primero);
  }

  return (
    <section>
      <h1>Registro accesible</h1>
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
        <label htmlFor="ej6-nombre">Nombre</label>
        <input autoComplete="name" {...aria("nombre")} {...register("nombre")} />
        <MensajeError campo="nombre" errors={errors} />

        <label htmlFor="ej6-email">Email</label>
        <input
          type="email"
          autoComplete="email"
          {...aria("email")}
          {...register("email")}
        />
        <MensajeError campo="email" errors={errors} />

        <label htmlFor="ej6-edad">Edad</label>
        <input
          type="number"
          inputMode="numeric"
          {...aria("edad")}
          {...register("edad")}
        />
        <MensajeError campo="edad" errors={errors} />

        <label htmlFor="ej6-password">Contraseña</label>
        <input
          type="password"
          autoComplete="new-password"
          {...aria("password", "ej6-ayuda-password")}
          {...register("password", { deps: ["repetir"] })}
        />
        <p id="ej6-ayuda-password" className="ayuda">
          Mínimo 8 caracteres.
        </p>
        <MensajeError campo="password" errors={errors} />

        <label htmlFor="ej6-repetir">Repetir contraseña</label>
        <input
          type="password"
          autoComplete="new-password"
          {...aria("repetir")}
          {...register("repetir")}
        />
        <MensajeError campo="repetir" errors={errors} />

        <div className="en-linea">
          <input type="checkbox" {...aria("aceptaTerminos")} {...register("aceptaTerminos")} />
          <label htmlFor="ej6-aceptaTerminos">Acepto los términos</label>
        </div>
        <MensajeError campo="aceptaTerminos" errors={errors} />

        {/* Botón siempre pulsable salvo durante el envío: nunca "deshabilitado hasta que sea válido" */}
        <button disabled={isSubmitting}>
          {isSubmitting ? "Registrando…" : "Crear cuenta"}
        </button>
      </form>

      {/* La región role="status" existe siempre en el DOM; solo cambia su contenido,
          así el lector de pantalla detecta el cambio y lo anuncia. */}
      <p role="status" className="ok">
        {mensajeEstado}
      </p>
    </section>
  );
}

export default App;
