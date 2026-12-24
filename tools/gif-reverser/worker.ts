import { reverseGif, type Request } from "./core/reverse"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await reverseGif(data))
  } catch (error) {
    self.postMessage({
      kind:
        error instanceof Error && error.message === "invalid"
          ? "invalid"
          : "failed",
    })
  }
}
