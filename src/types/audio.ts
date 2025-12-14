export interface SpeakOptions {
  model?: string; // "whisper-1", "gpt-4o-transcribe", etc.
  targetSampleRate?: number; // default 16000
  cleanupTempFiles?: boolean;
}
export interface SpeechResult {
  text: string;
  words?: Array<{ word: string; start: number; end: number }>;
  language: string;
  duration: number;
}
