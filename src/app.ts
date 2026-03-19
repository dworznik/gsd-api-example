import { Hono } from "hono";
import { Effect } from "effect";
import { checkHealth } from "./routes/health.js";
import type { HealthResponse } from "./routes/health.js";

const app = new Hono();

app.get("/api/health", async (c) => {
  const result = await Effect.runPromise(
    checkHealth.pipe(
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

export default app;
