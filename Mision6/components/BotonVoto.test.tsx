import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BotonVoto from "./BotonVoto";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("<BotonVoto />", () => {
  it("muestra los likes que devuelve el servidor tras votar", async () => {
    // Simulamos el API: responde 201 con 42 likes.
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ likes: 42 }, { status: 201 })));
    render(<BotonVoto slug="coco" likesIniciales={5} />);

    await userEvent.click(screen.getByRole("button", { name: "👍 Me gusta" }));

    expect(await screen.findByText("42")).toBeTruthy();
  });

  it("si el API falla, enseña el error y NO cambia el contador", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "No existe la película" }, { status: 404 })));
    render(<BotonVoto slug="fantasma" likesIniciales={5} />);

    await userEvent.click(screen.getByRole("button", { name: "👎 No me gusta" }));

    expect((await screen.findByRole("alert")).textContent).toContain("No existe la película");
    expect(screen.getByTestId("likes").textContent).toBe("5");
  });
});
