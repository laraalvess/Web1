import { z } from "zod";

// Forma que esperamos de cada post de JSONPlaceholder.
export const esquemaPost = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

export const esquemaListaPosts = z.array(esquemaPost);

// Versión "rota" a propósito: el API devuelve id numérico, aquí exigimos string.
export const esquemaListaPostsRoto = z.array(esquemaPost.extend({ id: z.string() }));
