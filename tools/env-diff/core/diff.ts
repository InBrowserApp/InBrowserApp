import { parseEnv } from "@workspace/dotenv"

const limit = 256 * 1024
type Values = Record<string, string>
export type Configuration = {
  values?: Values
  issue?: "invalid" | "tooLarge" | "unreadable"
  warnings?: Record<"duplicate" | "smartQuote", number[]>
  line?: number
}

export function parse(text: string): Configuration {
  if (text.length > limit || new TextEncoder().encode(text).length > limit)
    return { issue: "tooLarge" }
  if (text.includes("\0")) return { issue: "unreadable" }
  const { values, diagnostics } = parseEnv(text)
  // Invalid assignments may include sensitive fragments. Keep only the line number.
  if (!diagnostics.length) return { values }
  const warnings = { duplicate: [] as number[], smartQuote: [] as number[] }
  for (const { code, severity, line } of diagnostics) {
    if (severity === "error") return { issue: "invalid", line }
    if (code === "duplicate" || code === "smartQuote") warnings[code].push(line)
  }
  return { values, warnings }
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
