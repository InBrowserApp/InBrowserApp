import { parseCsv } from "@workspace/record-csv/table"

export const limit = 256 * 1024
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
export function convert(source: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source.trim()) return null
  let records: string[][]
  try {
    const { rows, blankRows } = parseCsv(source)
    records = rows.filter((_, i) => !blankRows?.has(i))
  } catch {
    return { error: "invalid" } as const
  }
  if (!records.length) return null
  const header = records[0]!.map((cell) => cell.trim().toUpperCase())
  if (
    header.length < 4 ||
    header.length > alphabet.length + 2 ||
    header[0] !== "QUESTION" ||
    header.at(-1) !== "ANSWER" ||
    header.slice(1, -1).some((name, i) => name !== alphabet[i])
  )
    return { error: "header" } as const
  if (records.length === 1) return { error: "onlyHeader" } as const
  const blocks: string[] = []
  for (let i = 1; i < records.length; i++) {
    const row = records[i]!
    const record = i + 1
    if (row.length !== header.length) return { error: "width", record } as const
    if (row.some((cell) => /[\p{Cc}\u2028\u2029]/u.test(cell)))
      return { error: "line", record } as const
    const cells = row.map((cell) => cell.trim())
    const question = cells[0]!
    // Moodle's Aiken reader treats these prefixes as options or answer keys.
    if (
      !/[^ \p{Cf}]/u.test(question) ||
      /^[\x20-\x7e]$/.test(question) ||
      /^(?:[A-Z][).]|ANSWER:)/.test(question)
    )
      return { error: "question", record } as const
    const choices = cells.slice(1, -1)
    while (choices.at(-1) === "") choices.pop()
    // Moodle displays these as HTML, where repeated spaces collapse.
    const labels = choices.map((value) =>
      value
        .replace(/\u200B/g, "")
        .replace(/ +/g, " ")
        .trim()
        .normalize()
    )
    if (
      choices.length < 2 ||
      labels.some((label) => !/[^\p{Cf}]/u.test(label)) ||
      new Set(labels).size !== choices.length
    )
      return { error: "choices", record } as const
    const key = cells.at(-1)!
    if (
      !/^[A-Za-z]$/.test(key) ||
      !choices[alphabet.indexOf(key.toUpperCase())]
    )
      return { error: "key", record } as const
    blocks.push(
      [
        question,
        ...choices.map((value, index) => alphabet[index] + ") " + value),
        "ANSWER: " + key.toUpperCase(),
      ].join("\n")
    )
  }
  return { text: blocks.join("\n\n") + "\n", count: blocks.length } as const
}
