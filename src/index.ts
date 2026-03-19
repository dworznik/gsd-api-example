export const APP_NAME = "gsd-api-example";

export function healthCheck(): { status: string; timestamp: string } {
  return {
    status: "ok",
    timestamp: new Date().toISOString(),
  };
}

export { default } from "./app.js";
