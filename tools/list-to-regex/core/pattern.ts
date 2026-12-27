export const maxLength = 100_000
export const modes = ["exact", "contains", "starts", "ends"] as const
export type Mode = (typeof modes)[number]
export const sample = "v1.2\nC++\nA|B"

function escapeValue(value: string) {
  return value
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(
      /[\p{Cc}]/gu,
      (c) => "\\x" + c.charCodeAt(0).toString(16).padStart(2, "0")
    )
}

export function generate(text: string, mode: Mode, trim: boolean) {
  if (text.length > maxLength) return null
  const unique = new Set<string>()
  for (const line of text.split(/\r\n?|[\n\u2028\u2029]/)) {
    const entry = trim ? line.trim() : line
    if (entry) unique.add(entry)
  }
  if (!unique.size) return { pattern: "", count: 0 }
  // In leftmost-first engines, a prefix must follow its longer alternative.
  const alternatives = Array.from(unique)
    .sort((a, b) => b.length - a.length)
    .map(escapeValue)
    .join("|")
  const body = unique.size === 1 ? alternatives : "(?:" + alternatives + ")"
  const start = mode === "exact" || mode === "starts" ? "^" : ""
  const end = mode === "exact" || mode === "ends" ? "$" : ""
  return { pattern: start + body + end, count: unique.size }
}
