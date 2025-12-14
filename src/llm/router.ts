import { AIProvider } from "../types/llm.ts";
import { AskAiRequest, AskAiResponse } from "../types/chat.ts";
import { ValidationError } from "../errors/ValidationError.ts";
import { OpenAIProvider } from "./openai.ts";
import { GeminiProvider } from "./gemini.ts";
import { ApiProvider } from "../types/common.ts";
import { SpeakOptions, SpeechResult } from "../types/audio.ts";
import { AudioError } from "../errors/AudioError.ts";

import { exec } from "child_process";

export function hasFfmpeg(): Promise<boolean> {
  return new Promise((resolve) => {
    exec("ffmpeg -version", (err) => {
      resolve(!err);
    });
  });
}

export class ModelRouter {
  private config: { apiKeys: Array<ApiProvider> };

  constructor(config: { apiKeys: Array<ApiProvider> }) {
    this.config = config;
  }
  async speak(
    input: File | Buffer | string,
    options?: SpeakOptions
  ): Promise<SpeechResult> {
    if (!input) {
      throw new AudioError(
        "Audio error:",
        "you need to provide an audio file."
      );
    }
    if (!(await hasFfmpeg())) {
      throw new AudioError(
        "Audio error:",
        "you need to install ffmpeg to use audio routes. Arch linux example: ```bash\
      sudo pacman -S ffmpeg```"
      );
    }
    
  }

  async askAi(
    model: string,
    prompt: string,
    settings = {}
  ): Promise<AskAiResponse> {
    if (!model) {
      throw new ValidationError("Model name is required", "model");
    }

    if (!prompt || prompt.trim().length === 0) {
      throw new ValidationError("Prompt cannot be empty", "prompt");
    }

    const t0 = Date.now();

    const provider = this.pickProviderByModel(model);
    const response = await provider.chat(prompt, {
      ...settings,
      model,
    });

    const latency = Date.now() - t0;

    return {
      text: response,
      provider: provider.name,
      model,
      latency,
    };
  }

  pickProviderByModel = (model: string): AIProvider => {
    const normalized = model.trim().toLowerCase();

    if (OpenAIChatModels.includes(normalized)) {
      const openAiKey = this.config.apiKeys.find(
        (api: ApiProvider) => api.provider === "openAi"
      )?.key;

      if (!openAiKey) {
        throw new Error(
          `Please provide API key for openAi provider. Available providers: ${this.config.apiKeys
            .map((a) => a.provider)
            .join(", ")}`
        );
      }

      return new OpenAIProvider({ apiKey: openAiKey });
    }

    if (GeminiModels.includes(normalized)) {
      const geminiKey = this.config.apiKeys.find(
        // Fixed variable name
        (api: ApiProvider) => api.provider === "gemini"
      )?.key;

      if (!geminiKey) {
        // Fixed variable name
        throw new Error(
          `Please provide API key for gemini provider. Available providers: ${this.config.apiKeys
            .map((a) => a.provider)
            .join(", ")}`
        );
      }

      return new GeminiProvider({ apiKey: geminiKey });
    }
    throw new Error(`Unsupported model: ${model}`);
  };
}

// Gemini
export const GeminiModels = [
  "gemini-3-pro-preview",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.5-flash-lite-preview-09-2025",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash-preview-09-2025",
  "gemini-2.5-flash",
  "gemini-2.5-pro",
];

// OpenAi
export const OpenAIChatModels = [
  "gpt-4o",
  "gpt-4o-mini",
  "gpt-4o-micro",
  "gpt-4.1",
  "gpt-4.1-mini",
  "gpt-4.1-preview",
  "gpt-3.5-turbo",
];

// Anthropic
export const ClaudeModels = [
  "claude-3-opus",
  "claude-3-sonnet",
  "claude-3-haiku",
  "claude-3.5-sonnet",
];

// Groq (fast inference)
export const GroqModels = ["llama3-8b-instant", "llama3-70b-instant"];
