import { failure } from "@workspace/spreadsheet-export/errors"
import { extract } from "./read"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(
    await extract(data).catch((error) =>
      failure(error) === "resource" ? "limit" : "failed"
    )
  )
}
