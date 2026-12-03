import { openArchive } from "./core/archive"
import { parseFeed, type FeedResult } from "./core/feed"
import { sample } from "./sample"

self.onmessage = async ({ data }: MessageEvent<File | null>) => {
  try {
    const result = data ? await openArchive(data) : parseFeed(sample)
    self.postMessage(result)
  } catch {
    self.postMessage({ error: "invalidZip" } satisfies FeedResult)
  }
}
