import { generateExample } from "./core/generate"

self.onmessage = (event: MessageEvent<string>) => {
  self.postMessage(
    generateExample(event.data, Math.floor(Math.random() * 2 ** 32))
  )
}
