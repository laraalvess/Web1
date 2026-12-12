import { describe, it, expect } from "vitest";
import { POST } from "./route";

// Llamamos al Route Handler directamente, como haría Next, y miramos
// el código de estado y el JSON: eso es lo que ve quien usa el API.
function llamar(slug: string, cuerpo: string) {
  const req = new Request(`http://localhost/api/peliculas/${slug}/votos`, {
    method: "POST",
    body: cuerpo,
  });
  return POST(req, { params: Promise.resolve({ slug }) });
}

describe("POST /api/peliculas/[slug]/votos", () => {
  it("201 y los likes suben en 1 con un voto válido", async () => {
    const primera = await (await llamar("coco", '{"voto":1}')).json();
    const res = await llamar("coco", '{"voto":1}');
    expect(res.status).toBe(201);
    expect((await res.json()).likes).toBe(primera.likes + 1);
  });

  it("400 si el voto no es 1 ni -1", async () => {
    const res = await llamar("coco", '{"voto":5}');
    expect(res.status).toBe(400);
  });

  it("400 si el cuerpo no es JSON", async () => {
    const res = await llamar("coco", "esto no es json");
    expect(res.status).toBe(400);
  });

  it("404 si la película no existe", async () => {
    const res = await llamar("no-existe", '{"voto":1}');
    expect(res.status).toBe(404);
  });
});
