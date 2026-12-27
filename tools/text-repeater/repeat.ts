import { parseDecimalText } from "@workspace/localized-number"

const encoder = new TextEncoder()
const limit = 1024 * 1024
export const separators = {
  line: "\n",
  space: " ",
  comma: ", ",
  tab: "\t",
  none: "",
  custom: "",
}
export type Separator = keyof typeof separators

export function repeatText(
  source: string,
  count: string,
  separator: string,
  lang: string
) {
  const parsed = parseDecimalText(
    count.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  const copies =
    parsed.kind === "valid" && /^\d+$/.test(parsed.value)
      ? Number(parsed.value)
      : 0
  if (copies < 1 || copies > 100000) return { error: "invalid" as const }
  if (!source) return {}
  // UTF-16 length is a lower bound on UTF-8 bytes. Avoid encoding oversized pastes.
  function size(s: string) {
    return s.length > limit ? s.length : encoder.encode(s).length
  }
  const bytes = size(source) * copies + size(separator) * (copies - 1)
  if (bytes > limit) return { error: "large" as const }
  const text =
    copies === 1 ? source : source + (separator + source).repeat(copies - 1)
  const preview = text.slice(0, 10000).replace(/[\uD800-\uDBFF]$/, "")
  return { text, bytes, preview }
}
