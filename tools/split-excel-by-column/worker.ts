import { failure } from "@workspace/spreadsheet-conversion"
import type { Failure } from "@workspace/spreadsheet-conversion/types"
import { archive, group, load, type Preview, type Sheet } from "./core/split"

export type Reply =
  | { sheets: Sheet[] }
  | { groups: Preview[] }
  | { blob: Blob }
  | { error: Failure | "many" | "limit" }
type Request =
  | { file: File }
  | { sheet: number; column: number; download: boolean }
let tables: ReturnType<typeof load>
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if ("file" in data) {
      if (data.file.size > 30 * 1024 * 1024) throw new Error("too large")
      tables = load(new Uint8Array(await data.file.arrayBuffer()))
      self.postMessage({ sheets: tables.map((t) => t.info) })
      return
    }
    const table = tables[data.sheet]!
    const groups = group(table, data.column)
    if (!groups) return self.postMessage({ error: "many" })
    if (!data.download)
      return self.postMessage({ groups: groups.map((g) => g.preview) })
    const blob = archive(table, groups)
    self.postMessage(blob ? { blob } : { error: "limit" })
  } catch (reason) {
    self.postMessage({ error: failure(reason) })
  }
}
