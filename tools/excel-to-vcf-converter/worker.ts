import { failure } from "@workspace/spreadsheet-export/errors"
import { readSheets } from "./core/read"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(
    await readSheets(data).catch((error) =>
      failure(error) === "resource" ? "limit" : "failed"
    )
  )
}
