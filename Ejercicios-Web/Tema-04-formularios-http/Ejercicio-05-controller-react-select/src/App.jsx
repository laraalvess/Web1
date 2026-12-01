// Ejercicio 05 · Controller con un componente de terceros
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

// Ejercicio 5: react-select es un componente controlado (value/onChange),
// así que no vale register: lo conectamos a RHF con Controller.
const LENGUAJES = [
  { value: "js", label: "JavaScript" },
  { value: "ts", label: "TypeScript" },
  { value: "py", label: "Python" },
  { value: "java", label: "Java" },
];

function App() {
  const [elegido, setElegido] = useState(null);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { lenguaje: null } });

  function onSubmit(datos) {
    // react-select guarda el objeto opción completo: { value, label }
    setElegido(datos.lenguaje);
  }

  return (
    <section>
      <h1>Controller con react-select</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="ej5-lenguaje">Lenguaje favorito</label>
        <Controller
          name="lenguaje"
          control={control}
          rules={{ required: "Elige un lenguaje" }}
          render={({ field }) => (
            <Select
              {...field} // value, onChange, onBlur, name y ref
              inputId="ej5-lenguaje"
              options={LENGUAJES}
              placeholder="Selecciona…"
              isClearable
              aria-invalid={errors.lenguaje ? "true" : "false"}
            />
          )}
        />
        {errors.lenguaje && <p className="error">{errors.lenguaje.message}</p>}

        <button>Enviar</button>
      </form>
      {elegido && <p className="ok">Has elegido {elegido.label}</p>}
    </section>
  );
}

export default App;
