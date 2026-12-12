import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BotonTema from "./BotonTema";

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset.tema;
  vi.unstubAllGlobals();
});

// Simula el modo del sistema operativo (claro u oscuro).
function sistemaEnModo(modo: "claro" | "oscuro") {
  vi.stubGlobal("matchMedia", (consulta: string) => ({
    matches: consulta === "(prefers-color-scheme: light)" && modo === "claro",
  }));
}

describe("<BotonTema />", () => {
  it("con el sistema en oscuro, cada clic alterna claro/oscuro y lo recuerda", async () => {
    sistemaEnModo("oscuro");
    render(<BotonTema />);
    const boton = screen.getByRole("button", { name: /modo claro y oscuro/i });

    await userEvent.click(boton);
    expect(document.documentElement.dataset.tema).toBe("claro");
    expect(localStorage.getItem("tema")).toBe("claro");

    await userEvent.click(boton);
    expect(document.documentElement.dataset.tema).toBe("oscuro");
    expect(localStorage.getItem("tema")).toBe("oscuro");
  });

  it("con el sistema en claro, el primer clic pasa a oscuro", async () => {
    sistemaEnModo("claro");
    render(<BotonTema />);
    await userEvent.click(screen.getByRole("button", { name: /modo claro y oscuro/i }));
    expect(document.documentElement.dataset.tema).toBe("oscuro");
  });

  it("al cargar aplica la elección guardada en una visita anterior", () => {
    localStorage.setItem("tema", "claro");
    render(<BotonTema />);
    expect(document.documentElement.dataset.tema).toBe("claro");
  });
});
