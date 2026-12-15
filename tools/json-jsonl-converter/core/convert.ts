import { createScanner, visit } from "jsonc-parser"

export type Request = { input: string; from: "JSON" | "JSONL" }
export type Result =
  | { kind: "success"; text: string; count: number }
  | { kind: "invalidJson" | "invalidJsonl"; line: number }

function toJsonl(input: string): Result {
  // Validate strictly, then copy the original tokens. Re-serializing parsed
  // numbers would round large IDs and change decimal and exponent notation.
  try {
    JSON.parse(input)
  } catch {
    let firstError = input.length
    visit(
      input,
      {
        onError: (_, offset) => {
          firstError = Math.min(firstError, offset)
        },
      },
      { disallowComments: true }
    )
    const line = input.slice(0, firstError).split(/\r\n?|\n/).length
    return { kind: "invalidJson", line }
  }

  const document = input.trim()
  const items = document.startsWith("[") ? document.slice(1, -1) : document
  const scanner = createScanner(items, true)
  const records: string[] = []
  let depth = 0
  let record = ""
  while (scanner.getPosition() < items.length) {
    scanner.scan()
    const token = items.slice(scanner.getTokenOffset(), scanner.getPosition())
    if (token === "," && depth === 0) {
      records.push(record)
      record = ""
      continue
    }
    if (token === "[" || token === "{") depth++
    if (token === "]" || token === "}") depth--
    record += token
  }
  if (record) records.push(record)
  const text = records.length ? records.join("\n") + "\n" : ""
  return { kind: "success", text, count: records.length }
}

function toJson(input: string): Result {
  const records: string[] = []
  for (const [index, line] of input.split(/\r\n?|\n/).entries()) {
    if (/^[\t ]*$/.test(line)) continue
    try {
      JSON.parse(line)
    } catch {
      return { kind: "invalidJsonl", line: index + 1 }
    }
    records.push(line.trim())
  }
  const text = records.length ? `[\n  ${records.join(",\n  ")}\n]\n` : "[]\n"
  return { kind: "success", text, count: records.length }
}

export function convert({ input, from }: Request): Result {
  const source = input.replace(/^\uFEFF/u, "")
  return from === "JSON" ? toJsonl(source) : toJson(source)
}
