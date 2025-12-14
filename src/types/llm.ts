import { ChatSettings } from "./chat.ts";

export interface AIProvider {
  name: string;
  chat: (prompt: string, settings: ChatSettings) => Promise<any>;
}
