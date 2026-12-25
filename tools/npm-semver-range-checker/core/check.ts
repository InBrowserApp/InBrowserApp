import Range from "semver/classes/range"
import parse from "semver/functions/parse"
import type SemVer from "semver/classes/semver"

type Row = { text: string; status: "match" | "outside" | "invalid" }
type Check = {
  error?: "badRange" | "longRange" | "tooMany"
  expanded?: string
  rows?: Row[]
  highest?: string
}

export function check(expression: string, versions: string): Check {
  const input = expression.trim()
  if (!input) return {}
  if (input.length > 512) return { error: "longRange" }
  let range: Range
  try {
    range = new Range(input)
  } catch {
    return { error: "badRange" }
  }
  const expanded = range.range.replaceAll("||", " || ") || "*"
  const rows: Row[] = []
  let highest: SemVer | undefined
  for (const [line] of versions.matchAll(/[^\r\n]+/g)) {
    const text = line.trim()
    if (!text) continue
    if (rows.length === 1000) return { expanded, error: "tooMany" }
    const version = parse(text)
    if (!version) {
      rows.push({
        text: text.length > 256 ? text.slice(0, 256) + "…" : text,
        status: "invalid",
      })
      continue
    }
    const matches = range.test(version)
    if (matches && (!highest || version.compare(highest) > 0)) highest = version
    rows.push({ text, status: matches ? "match" : "outside" })
  }
  return { expanded, rows, highest: highest?.raw }
}
