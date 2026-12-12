import { visit } from "jsonc-parser"

type Field = { name: string; count: number; suggested: boolean }
export type DocumentFields = { fields: Field[]; spans: Uint32Array }
export type Scan = DocumentFields | "invalid" | "noFields" | "failed"

const common = new Set([
  "password",
  "passwd",
  "secret",
  "clientsecret",
  "privatekey",
  "apikey",
  "xapikey",
  "token",
  "accesstoken",
  "refreshtoken",
  "idtoken",
  "authorization",
  "cookie",
  "setcookie",
  "sessionid",
  "email",
  "emailaddress",
  "phone",
  "phonenumber",
  "mobilephone",
  "ssn",
  "cardnumber",
])

export function scan(input: string): Scan {
  try {
    JSON.parse(input)
  } catch {
    return "invalid"
  }
  const indices = new Map<string, number>()
  const fields: Field[] = []
  // Store field index, value start and exclusive end as triples for a single worker transfer.
  const spans: number[] = []
  let pending: number | undefined
  const containers: (number | undefined)[] = []
  function record(start: number, end: number) {
    if (pending === undefined) return
    spans.push(pending, start, end)
    pending = undefined
    return spans.length - 1
  }
  function begin(offset: number) {
    // Reserve the parent's end before visiting children so a selected subtree is replaced once.
    containers.push(record(offset, offset))
  }
  function end(offset: number, length: number) {
    const slot = containers.pop()
    if (slot !== undefined) spans[slot] = offset + length
  }
  try {
    visit(input, {
      onObjectProperty(name) {
        pending = indices.get(name)
        if (pending === undefined) {
          pending = fields.length
          indices.set(name, pending)
          fields.push({
            name,
            count: 0,
            suggested: common.has(name.toLowerCase().replace(/[-_ ]/g, "")),
          })
        }
        fields[pending]!.count++
      },
      onObjectBegin: begin,
      onArrayBegin: begin,
      onObjectEnd: end,
      onArrayEnd: end,
      onLiteralValue(_, offset, length) {
        record(offset, offset + length)
      },
      onError() {
        throw new Error("Incomplete JSON scan")
      },
    })
  } catch {
    return "failed"
  }
  if (!fields.length) return "noFields"
  return { fields, spans: Uint32Array.from(spans) }
}

export function redact(
  input: string,
  { fields, spans }: DocumentFields,
  selected: Set<string>
) {
  if (!selected.size) return { text: "", count: 0 }
  const mask = fields.map((field) => selected.has(field.name))
  let cursor = 0
  let count = 0
  const pieces: string[] = []
  for (let i = 0; i < spans.length; i += 3) {
    const start = spans[i + 1]!
    if (start < cursor || !mask[spans[i]!]) continue
    pieces.push(input.slice(cursor, start), '"[REDACTED]"')
    cursor = spans[i + 2]!
    count++
  }
  pieces.push(input.slice(cursor))
  return { text: pieces.join(""), count }
}
