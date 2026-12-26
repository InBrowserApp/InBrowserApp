import { failure } from "@workspace/spreadsheet-conversion"
import type { Failure } from "@workspace/spreadsheet-conversion/types"
import { combine, load } from "./core/combine"
import type { Sheet } from "./core/layout"

export type Reply =
  | { sheets: Sheet[] }
  | { error: Failure | "limit" | "formats" }
  | { blob: Blob }
type Request = { file: File } | { names: string[]; source: boolean }
let loaded: ReturnType<typeof load>
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if ("file" in data) {
      if (data.file.size > 30 * 1024 * 1024) throw new Error("too large")
      loaded = load(new Uint8Array(await data.file.arrayBuffer()))
      self.postMessage({ sheets: loaded.tables.map((t) => t.info) })
    } else self.postMessage(combine(loaded, data.names, data.source))
  } catch (reason) {
    self.postMessage({ error: failure(reason) })
  }
}
