import { encodeAnimation } from "./encode"
import type { AnimationFormat, ConversionReply, OutputFormat } from "./types"

self.onmessage = async ({
  data: { file, format, target, requireAnimation },
}: MessageEvent<{
  file: File
  format: AnimationFormat
  target: OutputFormat
  requireAnimation: boolean
}>) => {
  let reply: ConversionReply
  try {
    reply = {
      result: await encodeAnimation(file, format, target, requireAnimation),
    }
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : ""
    reply = {
      error: message === "invalid" || message === "limit" ? message : "failed",
    }
  }
  self.postMessage(reply)
}
