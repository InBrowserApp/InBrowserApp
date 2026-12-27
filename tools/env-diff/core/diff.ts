import { parseEnv } from "@workspace/dotenv"

const limit = 256 * 1024
type Values = Record<string, string>
export type Configuration = {
  values?: Values
  issue?: "invalid" | "duplicate" | "smartQuote" | "tooLarge" | "unreadable"
  line?: number
}

export function parse(text: string): Configuration {
  if (text.length > limit || new TextEncoder().encode(text).length > limit)
    return { issue: "tooLarge" }
  if (text.includes("\0")) return { issue: "unreadable" }
  const { values, diagnostics } = parseEnv(text)
  // Invalid assignments may include sensitive fragments. Keep only the line number.
  const error = diagnostics.find((d) => d.severity === "error")
  if (error) return { issue: "invalid", line: error.line }
  const first = diagnostics[0]
  if (first)
    return {
      values,
      issue: first.code === "duplicate" ? "duplicate" : "smartQuote",
      line: first.line,
    }
  return { values }
}

export async function readFile(file: File): Promise<Configuration> {
  if (file.size > limit) return { issue: "tooLarge" }
  try {
    return parse(
      new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
    )
  } catch {
    return { issue: "unreadable" }
  }
}

export function compare(a: Values, b: Values) {
  const left = Object.keys(a).sort()
  const onlyA = left.filter((k) => !Object.hasOwn(b, k))
  const onlyB = Object.keys(b)
    .filter((k) => !Object.hasOwn(a, k))
    .sort()
  const changed = left.filter((k) => Object.hasOwn(b, k) && a[k] !== b[k])
  return {
    onlyA,
    onlyB,
    changed,
    same: left.length - onlyA.length - changed.length,
  }
}
