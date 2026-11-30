import { convertEmail } from "./convert"

type ConversionFailure = "invalid" | "incomplete" | "unsupported" | "failed"
export type Reply = { kind: "ready"; eml: Blob } | { kind: ConversionFailure }

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  let reply: Reply
  try {
    reply = { kind: "ready", eml: await convertEmail(file) }
  } catch (reason) {
    const code = reason instanceof Error ? reason.message : ""
    reply = {
      kind:
        code === "invalid" || code === "incomplete" || code === "unsupported"
          ? code
          : code === "protected"
            ? "unsupported"
            : "failed",
    }
  }
  self.postMessage(reply)
}
