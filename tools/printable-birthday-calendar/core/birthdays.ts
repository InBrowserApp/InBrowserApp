export const linesPerMonth = 6
export const days = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
type Entry = { day: number; name: string }
type Issue = { line: number; reason: "format" | "day" | "length" | "limit" }

const visible = /[^\s\u2800\p{Cc}\p{Default_Ignorable_Code_Point}]/u

function digit(s: string) {
  const value = s.charCodeAt(0)
  for (const zero of [0x660, 0x6f0, 0x966, 0xe50, 0xff10]) {
    if (value >= zero && value < zero + 10) return String(value - zero)
  }
  return s
}
export function parseMonth(
  text: string,
  lastDay: number
): { entries: Entry[]; issue?: Issue } {
  const entries: Entry[] = []
  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    const line = index + 1
    const trimmed = raw.trim()
    if (!trimmed) continue
    if (entries.length === linesPerMonth)
      return { entries, issue: { line, reason: "limit" } }
    const match = /^(\p{Nd}{1,2})\s+(.+)$/u.exec(trimmed)
    if (!match || !visible.test(match[2]!))
      return { entries, issue: { line, reason: "format" } }
    const day = Number(match[1]!.replace(/\p{Nd}/gu, digit))
    if (!day || day > lastDay)
      return { entries, issue: { line, reason: "day" } }
    const name = match[2]!
    if (/^.{17}/u.test(name))
      return { entries, issue: { line, reason: "length" } }
    entries.push({ day, name })
  }
  return { entries: entries.sort((a, b) => a.day - b.day) }
}
