import { NoctiError } from "./NoctiError.ts";

export class ValidationError extends NoctiError {
  constructor(message: string, field?: string) {
    super(message);
    this.field = field;
  }
  field?: string;
}
