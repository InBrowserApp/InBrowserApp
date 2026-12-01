import { processAgeFile, type AgeRequest } from "./core/operation"

self.onmessage = async ({ data }: MessageEvent<AgeRequest>) => {
  self.postMessage(await processAgeFile(data))
}
