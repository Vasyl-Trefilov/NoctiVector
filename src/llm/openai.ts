import { ChatSettings } from "../types/chat.ts";
import { AIProvider } from "../types/llm.ts";

export class OpenAIProvider implements AIProvider {
  name = "OpenAI";

  private config: { apiKey: string };

  constructor(config: { apiKey: string }) {
    this.config = config;
  }

  async chat(prompt: string, settings: ChatSettings) {
    try {
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.config.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: settings?.model || "gpt-4.1",
            messages: [
              {
                role: "system",
                content: "You are a helpful assistant.",
              },
              { role: "user", content: prompt },
            ],
            max_completion_tokens: settings?.maxTokens || null,
            temperature: settings?.temperature || 0.8,
            top_p: settings?.topP || null,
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

      const text = data.choices?.[0]?.message?.content;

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
