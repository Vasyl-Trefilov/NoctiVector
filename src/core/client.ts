import { Config } from "./config.ts";
import { ModelRouter } from "../llm/router.ts";
import { ApiProvider } from "../types/common.ts";
// import { AudioModule } from "../audio";

export class NoctiVector {
  config: Config;
  llm: ModelRouter;
  // audio: AudioModule;

  constructor(apiKeys: Array<ApiProvider>, options = {}) {
    this.config = new Config(apiKeys, options);
    this.llm = new ModelRouter(this.config);
    // this.audio = new AudioModule(this.config);
  }
  askAi(model: string, prompt: string, settings = {}) {
    return this.llm.askAi(model, prompt, settings);
  }
}
