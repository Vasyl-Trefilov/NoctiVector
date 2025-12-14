export class NoctiError extends Error {
  constructor(message: string, public cause?: any) {
    super(message);
    this.name = new.target.name;
  }
}
