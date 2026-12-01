import { generateExample } from "./core/generate"

self.onmessage = (event: MessageEvent<{ schema: string; seed: number }>) => {
  const { schema, seed } = event.data
  self.postMessage(generateExample(schema, seed))
}
