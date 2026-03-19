import { Effect } from "effect";
import type { ServiceUnavailableError } from "../errors.js";

export interface HealthResponse {
  readonly status: string;
  readonly timestamp: string;
}

export const checkHealth: Effect.Effect<
  HealthResponse,
  ServiceUnavailableError
> = Effect.succeed({
  status: "ok",
  timestamp: new Date().toISOString(),
});
