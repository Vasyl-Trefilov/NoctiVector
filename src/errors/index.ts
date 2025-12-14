import { APIError } from "./APIError.js";
import { AuthError } from "./AuthError.js";
import { ProviderUnavailableError } from "./ProviderError.js";
import { RateLimitError } from "./RateLimitError.js";
import { ValidationError } from "./ValidationError.js";
import { AudioError } from "./AudioError.ts";

export const Errors = {
  auth: (msg = "Invalid API key") => new AuthError(msg),
  validation: (field: string, msg: string) => new ValidationError(msg, field),
  api: (status: number, body: string) =>
    new APIError("API request failed", status, body),
  rateLimit: () => new RateLimitError("Rate limit exceeded"),
  provider: (msg: string) => new ProviderUnavailableError(msg),
  audio: (msg: string) => new AudioError("Audio error:", msg),
};
