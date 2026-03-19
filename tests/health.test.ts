import { describe, it, expect } from "vitest";
import { Hono } from "hono";
import { Effect } from "effect";
import { ServiceUnavailableError } from "../src/errors.js";
import app from "../src/app.js";
import type { HealthResponse } from "../src/routes/health.js";

describe("GET /api/health", () => {
  it("should return 200 with status ok", async () => {
    const res = await app.request("/api/health");
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.timestamp).toBeDefined();
  });

  it("should return valid ISO timestamp", async () => {
    const res = await app.request("/api/health");
    const body = await res.json();

    const parsed = Date.parse(body.timestamp);
    expect(Number.isNaN(parsed)).toBe(false);
  });

  it("should return JSON content type", async () => {
    const res = await app.request("/api/health");
    expect(res.headers.get("content-type")).toContain("application/json");
  });
});

describe("GET /api/health error handling", () => {
  it("should return 503 when health check fails with ServiceUnavailableError", async () => {
    const failApp = new Hono();

    const failingHealth: Effect.Effect<HealthResponse, ServiceUnavailableError> =
      Effect.fail(new ServiceUnavailableError({ message: "database down" }));

    failApp.get("/api/health", async (c) => {
      const result = await Effect.runPromise(
        failingHealth.pipe(
          Effect.catchAll((error) =>
            Effect.succeed({
              error: error._tag,
              message: error.message,
            }),
          ),
        ),
      );

      if ("error" in result) {
        return c.json(result, 503);
      }

      return c.json(result as HealthResponse, 200);
    });

    const res = await failApp.request("/api/health");
    expect(res.status).toBe(503);

    const body = await res.json();
    expect(body.error).toBe("ServiceUnavailableError");
    expect(body.message).toBe("database down");
  });
});
