import { describe, it, expect } from "vitest";
import { validarVoto } from "./validacion";

describe("validarVoto", () => {
  it("acepta 1 y -1", () => {
    expect(validarVoto({ voto: 1 })).toEqual({ ok: true, voto: 1 });
    expect(validarVoto({ voto: -1 })).toEqual({ ok: true, voto: -1 });
  });

  it('rechaza el texto "1" aunque parezca un número', () => {
    expect(validarVoto({ voto: "1" }).ok).toBe(false);
  });

  it("rechaza 0, 2 y votos que no vienen", () => {
    expect(validarVoto({ voto: 0 }).ok).toBe(false);
    expect(validarVoto({ voto: 2 }).ok).toBe(false);
    expect(validarVoto({}).ok).toBe(false);
  });

  it("rechaza null y cosas que no son objetos", () => {
    expect(validarVoto(null).ok).toBe(false);
    expect(validarVoto(5).ok).toBe(false);
  });
});
