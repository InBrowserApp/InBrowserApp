import { failure } from "@workspace/spreadsheet-conversion"
import type { Failure } from "@workspace/spreadsheet-conversion/types"
import { openWorkbook, split, type Sheet } from "./core/split"

export type Reply =
  | { sheets: Sheet[] }
  | { error: Failure }
  | { filename: string; blob: Blob }
export type Request = { file: File } | { names: string[] }

let loaded: ReturnType<typeof openWorkbook>
let filename: string
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if ("file" in data) {
      filename = data.file.name
      loaded = openWorkbook(new Uint8Array(await data.file.arrayBuffer()))
      self.postMessage({ sheets: loaded.sheets })
    } else {
      self.postMessage(split(loaded.book, filename, data.names))
    }
  } catch (reason) {
    self.postMessage({ error: failure(reason) })
  }
}
