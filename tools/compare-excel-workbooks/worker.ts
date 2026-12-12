import type { Messages } from "./types"
import { compare, csvReport, type Difference } from "./core/compare"
import { readBook } from "./read"
import { budget } from "./example"

export type Inputs = { original: File | "example"; updated: File | "example" }
export type Request = Inputs & { messages: Messages }
export type Reply =
  | { differences: Difference[]; csv: Blob }
  | keyof Inputs
  | "failed"

async function compareFiles({
  original,
  updated,
  messages,
}: Request): Promise<Reply> {
  const left =
    original === "example"
      ? budget(false)
      : await readBook(original).catch(() => null)
  if (!left) return "original"
  const right =
    updated === "example"
      ? budget(true)
      : await readBook(updated).catch(() => null)
  if (!right) return "updated"
  const differences = compare(left, right)
  const csv = new Blob(["\uFEFF", csvReport(differences, messages)], {
    type: "text/csv;charset=utf-8",
  })
  return { differences, csv }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  self.postMessage(await compareFiles(data).catch(() => "failed"))
}
