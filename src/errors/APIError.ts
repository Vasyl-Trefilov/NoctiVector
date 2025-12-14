import { NoctiError } from "./NoctiError.ts";

export class APIError extends NoctiError {
  constructor(
    message: string,
    public status?: number,
    public responseBody?: any
  ) {
    super(message);
  }
}
