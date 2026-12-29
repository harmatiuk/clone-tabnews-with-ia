import { describe, expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("responde 200 e mostra a página em construção", async () => {
    const response = await fetch(baseUrl);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain("Em construção");
  });
});

describe("GET em endereço inexistente", () => {
  test("responde 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});

// ERROS PROPOSITAIS (devem ser barrados pelo CI)
const variavelNaoUsada = 42;

describe("Erros propositais", () => {
  test("usa um mock", () => {
    const falso = vi.fn(() => 1);
    expect(falso()).toBe(1);
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBe(true);
    });
  });
});
