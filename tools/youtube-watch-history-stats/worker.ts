import { analyze } from "./core/stats"
self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await analyze(data))
}
