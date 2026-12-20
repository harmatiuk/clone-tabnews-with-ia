import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e o estado do banco", async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(after + 1000);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBeTypeOf("number");
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeTypeOf("number");
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});

describe("GET /api/v1/status sem asserção", () => {
  test("apenas faz a requisição", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
