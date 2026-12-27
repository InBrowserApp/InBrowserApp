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
type Addresses = Record<string, string[]>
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
  let addresses: Addresses
  let parts: string[]
  function flush() {
    const [first, ...rows] = batch
    chunks.push(
      new Blob([writeCsv(first!, rows, /^[\s\p{Cf}]*[=+@\-\t\r\n＝＋－＠]/u)])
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
        addresses = { "137": [], "151": [], "130": [], "129": [] }
        parts = []
        break
      case "smses/mms/parts":
      case "smses/mms/addrs":
        break
      case "smses/mms/parts/part":
        if (a.ct === "text/plain" && a.text != null) parts.push(a.text)
        break
      case "smses/mms/addrs/addr":
        if (
          a.address &&
          a.address !== "insert-address-token" &&
          Object.hasOwn(addresses, a.type!)
        )
          addresses[a.type!]!.push(a.address)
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
    const body = sms ? message.body : parts.join("\n")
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
    const participants = ["137", "151", "130", "129"].map((k) =>
      addresses[k]!.join("~")
    )
    batch.push([
      utc,
      date,
      kind,
      box,
      address,
      contact,
      ...participants,
      read,
      body,
    ])
    if (preview.length < 10) {
      preview.push([
        utc.slice(0, 19).replace("T", " "),
        kind,
        (address || participants.filter(Boolean).join("~")).slice(0, 200),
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
