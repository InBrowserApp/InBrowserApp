import { readCsv, writeParquet } from "./conversion"
import type { Request, Response } from "./types"

let csv: ReturnType<typeof readCsv> | undefined

self.onmessage = async ({ data: request }: MessageEvent<Request>) => {
  const respond = (response: Response, transfer: Transferable[] = []) =>
    self.postMessage(response, { transfer })

  try {
    if (request.type === "read") {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(
        await request.file.arrayBuffer()
      )
      csv = readCsv(text, request.options)
      respond({ type: "preview", preview: csv.preview })
    } else if (csv) {
      const buffer = writeParquet(csv, request.kinds)
      respond({ type: "written", buffer }, [buffer])
    }
  } catch {
    respond({
      type: "error",
      error: request.type === "read" ? "readError" : "writeError",
    })
  }
}
