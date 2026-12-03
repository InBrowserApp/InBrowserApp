import { addressParser } from "postal-mime"

type Header = { name: string; value: string; start: number; end: number }
const decoder = new TextDecoder("utf-8")
const field = /^([!-9;-~]+):([^\r\n]*)$/
const mime = "application/mbox"
const from = [70, 114, 111, 109, 32]

function lineEnd(bytes: Uint8Array, start: number) {
  const lf = bytes.indexOf(10, start)
  return lf < 0 ? bytes.length : lf + 1
}

function readHeader(bytes: Uint8Array) {
  const start =
    bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf ? 3 : 0
  const headers: Header[] = []
  let cursor = start
  let hasBody = false
  while (cursor < bytes.length) {
    const lineStart = cursor
    cursor = lineEnd(bytes, cursor)
    const line = decoder
      .decode(bytes.subarray(lineStart, cursor))
      .replace(/\r?\n$/, "")
    if (!line) {
      hasBody = true
      break
    }
    const previous = headers.at(-1)
    if (previous && /^[ \t]/.test(line)) {
      previous.end = cursor
      previous.value += " " + line.trim()
      continue
    }
    const match = field.exec(line)
    if (!match) throw new Error("invalid")
    headers.push({
      name: match[1]!.toLowerCase(),
      value: match[2]!.trimStart(),
      start: lineStart,
      end: cursor,
    })
  }
  return { headers, start, body: cursor, hasBody }
}

function archiveDate(timestamp: number) {
  const date = new Date(timestamp)
  const year = date.getUTCFullYear()
  return year >= 0 && year <= 9999 ? date : undefined
}

function envelope(headers: Header[], lastModified: number) {
  const address = headers.find(({ name }) => name === "from")?.value ?? ""
  const sender =
    addressParser(address).find((item) => item.address)?.address ?? ""
  const mailbox = /^[!-~]+@[!-~]+$/.test(sender) ? sender : "MAILER-DAEMON"
  const timestamp = Date.parse(
    headers.find(({ name }) => name === "date")?.value ?? ""
  )
  const date =
    archiveDate(timestamp) ?? archiveDate(lastModified) ?? new Date(0)
  const [day, number, month, year, time] = date
    .toUTCString()
    .replace(",", "")
    .split(" ")
  const dayOfMonth = String(Number(number)).padStart(2, " ")
  return `From ${mailbox} ${day} ${month} ${dayOfMonth} ${time} ${year}\n`
}

function packMessage(file: File, bytes: Uint8Array) {
  const { headers, start, body, hasBody } = readHeader(bytes)
  const kept = headers.filter((header) => header.name !== "content-length")
  // Thunderbird uses two header fields to recognize boundaries between messages.
  if (kept.length < 2) throw new Error("invalid")

  const parts: BlobPart[] = [envelope(kept, file.lastModified)]
  let preserved = start
  // A source Content-Length would refer to the old payload, before mboxrd quoting.
  for (const header of headers) {
    if (header.name !== "content-length") continue
    parts.push(file.slice(preserved, header.start))
    preserved = header.end
  }

  for (
    let cursor = body;
    cursor < bytes.length;
    cursor = lineEnd(bytes, cursor)
  ) {
    let offset = cursor
    while (bytes[offset] === 62) offset++
    if (from.every((byte, index) => byte === bytes[offset + index])) {
      parts.push(file.slice(preserved, cursor), ">")
      preserved = cursor
    }
  }
  parts.push(file.slice(preserved))
  if (bytes.at(-1) !== 10) parts.push("\n")
  if (!hasBody) parts.push("\n")
  parts.push("\n")
  return parts
}

export async function createMailbox(files: File[], signal: AbortSignal) {
  const parts: BlobPart[] = []
  const skipped: string[] = []
  for (const file of files) {
    signal.throwIfAborted()
    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      signal.throwIfAborted()
      parts.push(new Blob(packMessage(file, bytes)))
    } catch {
      signal.throwIfAborted()
      skipped.push(file.name)
    }
  }
  return {
    blob: new Blob(parts, { type: mime }),
    count: parts.length,
    skipped,
  }
}
