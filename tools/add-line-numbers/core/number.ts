import { parseDecimalText } from "@workspace/localized-number"

const separators = {
  period: ". ",
  paren: ") ",
  colon: ": ",
  space: " ",
  tab: "\t",
}
export type Separator = keyof typeof separators

export function numberLines(
  input: string,
  start: string,
  separator: Separator,
  blank: boolean,
  lang: string
) {
  const parsed = parseDecimalText(start, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || !/^\d{1,9}$/.test(parsed.value))
    return { error: "invalid" } as const
  if (input.length > 1_000_000) return { error: "large" } as const
  // Odd slots hold the original separators. An empty tail after a break is not a line.
  const parts = input.split(/(\r\n|[\r\n\u2028\u2029])/, 200_002)
  const end = parts.length - (parts.at(-1) === "" ? 1 : 0)
  if (end > 200_000) return { error: "large" } as const
  let count = 0
  const first = Number(parsed.value)
  for (let i = 0; i < end; i += 2) {
    const line = parts[i]!
    if (!blank && !line.trim()) continue
    const label = String(first + count).padStart(parsed.value.length, "0")
    parts[i] = label + separators[separator] + line
    count++
  }
  return { text: parts.join(""), count }
}
