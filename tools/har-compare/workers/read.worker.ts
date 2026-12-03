import { parseHar, type Request } from "../core/har"

export type ReadResult =
  | { requests: Request[] }
  | { error: "readFailed" | "invalidHar" }

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  const text = await file.text().catch(() => null)
  if (text === null) {
    self.postMessage({ error: "readFailed" } satisfies ReadResult)
    return
  }
  try {
    self.postMessage({ requests: parseHar(text) } satisfies ReadResult)
  } catch {
    self.postMessage({ error: "invalidHar" } satisfies ReadResult)
  }
}
