import { extract } from "./read"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(
    await extract(data).catch((error) =>
      error instanceof Error && error.message === "resource"
        ? "limit"
        : "failed"
    )
  )
}
