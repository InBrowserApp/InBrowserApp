import type { Translation } from "./catalog"

const field =
  /^(msgctxt|msgid_plural|msgid|msgstr(?:\[\d+\])?)\s+("(?:[^"\\]|\\.)*")$/
const continuation = /^"(?:[^"\\]|\\.)*"$/
const escapes: Record<string, string> = {
  a: "\x07",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "\t",
  v: "\v",
}
function unquote(value: string) {
  return value
    .slice(1, -1)
    .replace(/\\(x[\da-fA-F]{1,2}|[0-7]{1,3}|.)/g, (_, code: string) => {
      if (code.length > 1 && code.startsWith("x")) {
        return String.fromCharCode(parseInt(code.slice(1), 16))
      }
      if (/^[0-7]/.test(code)) return String.fromCharCode(parseInt(code, 8))
      return escapes[code] ?? code
    })
}

export function readPo(text: string): Translation[] {
  const entries: Translation[] = []
  let fields = new Map<string, string>()
  let active = ""
  let line = 0
  let fuzzy = false
  let pluralCount = 0

  function finish() {
    const source = fields.get("msgid")
    const pluralSource = fields.get("msgid_plural")
    if (source === "") {
      const header = fields.get("msgstr") ?? ""
      const count = Number(
        header.match(/^Plural-Forms:.*\bnplurals\s*=\s*(\d+)/im)?.[1]
      )
      if (count >= 1 && count <= 100) pluralCount = count
    } else if (source !== undefined) {
      if (pluralSource === undefined) {
        entries.push({
          location: line,
          source,
          target: fields.get("msgstr") ?? "",
          fuzzy,
        })
      } else {
        const indexes = new Set(
          Array.from({ length: pluralCount }, (_, index) => index)
        )
        for (const key of fields.keys()) {
          const index = key.match(/^msgstr\[(\d+)\]$/)?.[1]
          if (index !== undefined) indexes.add(Number(index))
        }
        if (indexes.size === 0) indexes.add(0)
        for (const index of [...indexes].sort((a, b) => a - b)) {
          entries.push({
            location: line,
            plural: index,
            source: index === 0 && pluralCount !== 1 ? source : pluralSource,
            target: fields.get("msgstr[" + index + "]") ?? "",
            fuzzy,
          })
        }
      }
    } else if (fields.size) {
      throw new Error("Missing msgid")
    }
    fields = new Map()
    active = ""
    fuzzy = false
  }

  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    const content = raw.trim()
    if (!content || content.startsWith("#")) {
      if (fields.has("msgid")) finish()
      if (content.startsWith("#,")) {
        fuzzy ||= content
          .slice(2)
          .split(",")
          .some((flag) => flag.trim() === "fuzzy")
      }
      continue
    }

    const match = content.match(field)
    if (match) {
      const key = match[1]!
      const quoted = match[2]!
      if ((key === "msgid" || key === "msgctxt") && fields.has("msgid"))
        finish()
      if (key === "msgid") line = index + 1
      if (
        fields.has(key) ||
        (key.startsWith("msgstr") && !fields.has("msgid"))
      ) {
        throw new Error("Unexpected PO field")
      }
      active = key
      fields.set(key, unquote(quoted))
    } else if (active && continuation.test(content)) {
      fields.set(active, fields.get(active)! + unquote(content))
    } else {
      throw new Error("Invalid PO entry")
    }
  }
  finish()
  return entries
}
