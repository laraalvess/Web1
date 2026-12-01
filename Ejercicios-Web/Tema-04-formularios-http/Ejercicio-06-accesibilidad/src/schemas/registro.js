import { z } from "zod";

// Esquema del registro (el mismo del ejercicio 3): única fuente de verdad de las reglas.
export const esquemaRegistro = z
  .object({
    nombre: z.string().min(2, "El nombre es demasiado corto"),
    email: z.email("Email no válido"),
    password: z.string().min(8, "Mínimo 8 caracteres"),
    repetir: z.string(),
    // Los inputs siempre devuelven strings: coerce los convierte a número antes de validar.
    edad: z.coerce
      .number({ error: "Introduce tu edad en números" })
      .int("La edad debe ser un número entero")
      .min(18, "Debes ser mayor de edad"),
    aceptaTerminos: z.literal(true, { error: "Debes aceptar los términos" }),
  })
  // Validación cruzada: el error se asigna al campo "repetir".
  // Ojo: si falla el z.literal de los términos, Zod 4 no llega a ejecutar este refine.
  .refine((datos) => datos.password === datos.repetir, {
    error: "Las contraseñas no coinciden",
    path: ["repetir"],
  });

export const valoresInicialesRegistro = {
  nombre: "",
  email: "",
  password: "",
  repetir: "",
  edad: "",
  aceptaTerminos: false,
};
