import { describe, it, expect } from "vitest";
import { APP_NAME, healthCheck } from "../src/index";

describe("smoke tests", () => {
  it("should export the app name", () => {
    expect(APP_NAME).toBe("gsd-api-example");
  });

  it("should return a health check response", () => {
    const result = healthCheck();
    expect(result.status).toBe("ok");
    expect(result.timestamp).toBeDefined();
  });
});
