// Ejercicio 04 · Campos avanzados y reset
// Tema 04 · Formularios y peticiones HTTP
// Alumna: Lara Alves

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

// Ejercicio 4: select, grupo de checkboxes (array), defaultValues y reset().
const CATEGORIAS = ["Electrónica", "Hogar", "Libros", "Deporte"];
const ETIQUETAS = ["nuevo", "oferta", "eco", "destacado"];

const VALORES_INICIALES = {
  nombre: "",
  precio: "",
  categoria: "",
  etiquetas: ["nuevo"], // array: varios checkboxes con el mismo name
};

function App() {
  const [ultimoProducto, setUltimoProducto] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: VALORES_INICIALES });

  // El mensaje de éxito se oculta solo a los 3 segundos (y limpiamos el temporizador).
  useEffect(() => {
    if (!ultimoProducto) return;
    const id = setTimeout(() => setUltimoProducto(null), 3000);
    return () => clearTimeout(id);
  }, [ultimoProducto]);

  async function onSubmit(datos) {
    await new Promise((resolver) => setTimeout(resolver, 800)); // envío simulado
    setUltimoProducto(datos);
    reset(); // vuelve a los defaultValues
  }

  return (
    <section>
      <h1>Alta de producto: campos avanzados y reset</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="ej4-nombre">Nombre</label>
        <input
          id="ej4-nombre"
          {...register("nombre", { required: "El nombre es obligatorio" })}
        />
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}

        <label htmlFor="ej4-precio">Precio (€)</label>
        <input
          id="ej4-precio"
          type="number"
          step="0.01"
          {...register("precio", {
            valueAsNumber: true, // convierte el string del input a number
            min: { value: 0.01, message: "El precio debe ser positivo" },
            validate: (v) => !Number.isNaN(v) || "El precio es obligatorio",
          })}
        />
        {errors.precio && <p className="error">{errors.precio.message}</p>}

        <label htmlFor="ej4-categoria">Categoría</label>
        <select
          id="ej4-categoria"
          {...register("categoria", { required: "Elige una categoría" })}
        >
          <option value="">-- Selecciona --</option>
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.categoria && <p className="error">{errors.categoria.message}</p>}

        <fieldset>
          <legend>Etiquetas</legend>
          {ETIQUETAS.map((etiqueta) => (
            <label key={etiqueta} className="en-linea">
              <input
                type="checkbox"
                value={etiqueta}
                {...register("etiquetas", {
                  validate: (v) => v.length > 0 || "Marca al menos una etiqueta",
                })}
              />
              {etiqueta}
            </label>
          ))}
        </fieldset>
        {errors.etiquetas && <p className="error">{errors.etiquetas.message}</p>}

        <button disabled={isSubmitting}>
          {isSubmitting ? "Guardando…" : "Dar de alta"}
        </button>
      </form>

      {ultimoProducto && (
        <p className="ok">
          Producto «{ultimoProducto.nombre}» creado con etiquetas:{" "}
          {ultimoProducto.etiquetas.join(", ")}
        </p>
      )}
    </section>
  );
}

export default App;
