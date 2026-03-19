import { Data } from "effect";

export class ServiceUnavailableError extends Data.TaggedError(
  "ServiceUnavailableError",
)<{
  readonly message: string;
}> {}
