import { ChatSettings } from "../types/chat.ts";
import { AIProvider } from "../types/llm.ts";

export class GeminiProvider implements AIProvider {
  name = "Gemini";

  private config: { apiKey: string };

  constructor(config: { apiKey: string }) {
    this.config = config;
  }

  async chat(prompt: string, settings: ChatSettings): Promise<string> {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${settings?.model}:generateContent`,
        {
          method: "POST",
          headers: {
            "x-goog-api-key": `${this.config.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              temperature: settings?.temperature || 0.8,
              maxOutputTokens: settings?.maxTokens || 1024,
              topP: settings?.topP || 0.95,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${await response.text()}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(`Google AI Error: ${data.error.message}`);
      }

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        console.warn(
          "Unexpected response structure:",
          JSON.stringify(data, null, 2)
        );
        throw new Error("Could not extract text from response");
      }

      return text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}
