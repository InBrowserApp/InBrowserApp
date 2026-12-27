import { guardCsvDelimiters } from "@workspace/record-csv/preview"
import { SaxesParser } from "saxes"
import { writeCsv } from "@workspace/record-csv"

const headers = [
  "date_utc",
  "date_ms",
  "kind",
  "box",
  "address",
  "contact_name",
  "from",
  "to",
  "cc",
  "bcc",
  "read",
  "body",
]
const maxBytes = 64 * 1024 * 1024
const maxRows = 100000
type Attr = Record<string, string>
const roles = ["137", "151", "130", "129"] // From, To, CC, BCC
type Part = { seq: number; text: string }
function plainText(parts: Part[]) {
  if (parts.every((p) => Number.isSafeInteger(p.seq)))
    parts.sort((a, b) => a.seq - b.seq)
  return parts.map((p) => p.text).join("\n")
}
export type Result =
  | { error: "large" | "invalid" | "empty" | "error" }
  | { file: Blob; preview: string[][]; total: number }
function invalid(): never {
  throw new Error("Invalid message backup")
}
export async function convert(file: File): Promise<Result> {
  if (file.size > maxBytes) return { error: "large" }
  const parser = new SaxesParser()
  const path: string[] = []
  const chunks: BlobPart[] = ["\uFEFF"]
  const preview: string[][] = []
  let batch = [headers]
  let total = 0
  let count: string | undefined
  let message: Attr
  let addresses: string[][]
  let parts: Part[]
  function flush() {
    const [first, ...rows] = batch
    chunks.push(
      new Blob([
        writeCsv(
          first!,
          rows,
          /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-\t\r\n＝＋－＠]/u
        ),
      ])
    )
    batch = []
  }
  parser.on("doctype", invalid)
  parser.on("opentag", ({ name, attributes: a }) => {
    path.push(name)
    switch (path.join("/")) {
      case "smses":
        count = a.count
        break
      case "smses/sms":
      case "smses/mms":
        if (++total > maxRows) invalid()
        message = a
        if (name === "mms") {
          addresses = roles.map(() => [])
          parts = []
        } else if (a.address == null) invalid()
        break
      case "smses/mms/parts":
      case "smses/mms/addrs":
        break
      case "smses/mms/parts/part":
        if (a.ct === "text/plain" && a.text != null)
          parts.push({ text: a.text, seq: a.seq?.trim() ? Number(a.seq) : NaN })
        break
      case "smses/mms/addrs/addr":
        if (a.address && a.address !== "insert-address-token")
          addresses[roles.indexOf(a.type!)]?.push(a.address)
        break
      default:
        invalid()
    }
  })
  parser.on("closetag", ({ name }) => {
    path.pop()
    if (path.length !== 1) return
    const { date, read, address = "", contact_name: contact = "" } = message
    const sms = name === "sms"
    const box = sms ? message.type : message.msg_box
    const body = sms ? message.body : plainText(parts)
    if (
      !date ||
      !/^\d{1,16}$/.test(date) ||
      !box ||
      !/^\d+$/.test(box) ||
      body == null ||
      !read ||
      !/^[01]$/.test(read)
    )
      invalid()
    const utc = new Date(Number(date)).toISOString()
    const kind = name.toUpperCase()
    const participants = sms
      ? ["", "", "", ""]
      : addresses.map((values) => values.join("~"))
    batch.push(
      [utc, date, kind, box, address, contact, ...participants, read, body].map(
        guardCsvDelimiters
      )
    )
    if (preview.length < 10) {
      preview.push([
        utc.slice(0, 19).replace("T", " "),
        kind,
        (address || participants.slice(0, 2).filter(Boolean).join("~")).slice(
          0,
          200
        ),
        body.slice(0, 500),
      ])
    }
    if (batch.length >= 1000) flush()
  })
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true })
    const step = 256 * 1024
    for (let start = 0; start < file.size; start += step) {
      const chunk = await file.slice(start, start + step).arrayBuffer()
      parser.write(decoder.decode(chunk, { stream: true }))
    }
    parser.write(decoder.decode()).close()
    if (
      count !== undefined &&
      (!/^\d+$/.test(count) || Number(count) !== total)
    )
      invalid()
  } catch {
    return { error: total > maxRows ? "large" : "invalid" }
  }
  if (!total) return { error: "empty" }
  if (batch.length) flush()
  return {
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
    preview,
    total,
  }
}
