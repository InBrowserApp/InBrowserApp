import { indexMbox } from "@workspace/email/mbox"
import { writeCsv } from "@workspace/record-csv"

export type Reply =
  | { kind: "ready"; count: number; preview: string[][]; csv: Blob }
  | { kind: "invalid" | "failed" }

function guard(value: string) {
  // Some spreadsheet apps also split fields on semicolons or tabs.
  return value.replace(
    /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}

self.onmessage = async ({ data }: MessageEvent<File>) => {
  let reply: Reply
  try {
    const entries = await indexMbox(data, { threadHeaders: true })
    const rows = entries.map(({ date, from, to, subject, messageId }) =>
      [date, from, to, subject, messageId ?? ""].map(guard)
    )
    const text = writeCsv(["Date", "From", "To", "Subject", "Message-ID"], rows)
    reply = {
      kind: "ready",
      count: rows.length,
      preview: rows.slice(0, 10),
      csv: new Blob(["\uFEFF", text], { type: "text/csv;charset=utf-8" }),
    }
  } catch (error) {
    reply = {
      kind:
        error instanceof Error && error.message === "invalid"
          ? "invalid"
          : "failed",
    }
  }
  self.postMessage(reply)
}
