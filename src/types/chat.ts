export interface AskAiRequest {
  model: string;
  prompt: string;
  settings?: ChatSettings;
}
export interface AskAiResponse {
  text: string;
  provider: string;
  model: string;
  latency: number;
}
export type ChatSettings = {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  model?: string;
};
export interface ChatRequest {
  prompt: string;
  settings?: ChatSettings;
  metadata?: Record<string, any>;
}
export type ProviderRequest = {
  apiKey: string;
  endpoint?: string;
} & ChatRequest;
