import { convert, type Request, type Reply } from "./convert"

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const send = (value: Reply) => self.postMessage(value)
  try {
    send(await convert(data, (value) => send({ kind: "progress", value })))
  } catch {
    send({ kind: "error", message: data.settings ? "failed" : "invalid" })
  }
}
