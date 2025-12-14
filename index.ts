import { NoctiVector } from "./src/index.ts";

const nv = new NoctiVector([
  {
    provider: "openAi",
    key: "sk-...",
  },
  {
    provider: "gemini",
    key: "...",
  },
]);

let res = await nv.askAi("gpt-4o-mini", "What is 2+2?");

console.log(res);

res = await nv.askAi("gemini-2.5-flash-lite", "What is 3+3?");

console.log(res);

// await nv.speak()
