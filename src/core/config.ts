import { ApiProvider } from "../types/common.ts";

export class Config {
  apiKeys: Array<ApiProvider>;
  options: Object | undefined;
  constructor(apiKeys: Array<ApiProvider>, options = {}) {
    this.apiKeys = apiKeys;
    this.options = options;
  }
}
