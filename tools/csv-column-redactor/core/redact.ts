import { uniqueAfterProtection } from "@tool/unpivot-csv/table"
export const choices = ["keep", "mask", "alias", "remove"] as const
export type Rules = Partial<Record<number, (typeof choices)[number]>>

export function redact(records: string[][], rules: Rules) {
  if (!Object.keys(rules).length) return { error: "none" as const }
  const columns = records[0]!
    .map((_, index) => index)
    .filter((i) => rules[i] !== "remove")
  if (!columns.length) return { error: "allRemoved" as const }
  if (!uniqueAfterProtection(columns.map((i) => records[0]![i]!)))
    return { error: "exportCollision" as const }
  let changed = columns.length !== records[0]!.length
  // Never reuse an input value as an alias in the same column.
  const aliasers = columns.map((i) => {
    if (rules[i] !== "alias") return
    const ids = new Map<string, string>()
    const used = new Set(records.map((row) => row[i]))
    let next = 1
    return (value: string) => {
      let id = ids.get(value)
      if (!id) {
        do {
          id = "ID-" + (i + 1) + "-" + next++
        } while (used.has(id))
        ids.set(value, id)
      }
      return id
    }
  })
  const table = records.map((row, r) =>
    columns.map((i, j) => {
      const value = row[i]!
      if (!r || value === "") return value
      const replacement =
        rules[i] === "mask" ? "***" : (aliasers[j]?.(value) ?? value)
      if (replacement !== value) changed = true
      return replacement
    })
  )
  return changed ? { table } : { error: "none" as const }
}
