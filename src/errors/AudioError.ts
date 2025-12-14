export class AudioError extends Error {
  constructor(message: string, public cause?: any) {
    super(message);
    this.name = new.target.name;
  }
}
