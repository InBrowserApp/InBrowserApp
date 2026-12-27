import { serializeCsvRow } from "@workspace/record-csv/table"

function unique(names: string[]) {
  const keys = names.map((s) => s.trim())
  return !keys.includes("") && new Set(keys).size === keys.length
}
export function uniqueAfterProtection(names: string[]) {
  return unique(names.map(protect))
}
export function headers(records: string[][]) {
  const names = records[0]!
  return records.length > 1 && unique(names) ? names : null
}

export function unpivot(
  records: string[][],
  keep: number[],
  attribute: string,
  value: string,
  skip: boolean
) {
  const names = records[0]!
  const ids = names.map((_, i) => i).filter((i) => keep.includes(i))
  const measures = names.map((_, i) => i).filter((i) => !keep.includes(i))
  if (!measures.length) return { error: "allKept" as const }
  const header = [...ids.map((i) => names[i]!), attribute.trim(), value.trim()]
  if (!unique(header)) return { error: "collision" as const }
  if (
    !uniqueAfterProtection(header) ||
    !uniqueAfterProtection(measures.map((i) => names[i]!))
  )
    return { error: "exportCollision" as const }

  const table = [header]
  let characters = header.join("").length
  // Long identifiers and headers repeat for each observation. Bound the expanded size before serialization.
  for (const row of records.slice(1)) {
    const labels = ids.map((i) => row[i]!)
    const size = labels.reduce((n, label) => n + label.length, 0)
    for (const i of measures) {
      const cell = row[i]!
      if (skip && cell === "") continue
      characters += size + names[i]!.length + cell.length
      if (characters > 2000000 || (table.length + 1) * header.length > 200000)
        return { error: "expanded" as const }
      table.push([...labels, names[i]!, cell])
    }
  }
  if (table.length === 1) return { error: "none" as const }
  return { table }
}

function protect(cell: string) {
  if (/^[+-]\d+(?:[.,]\d+)?$/.test(cell)) return cell
  return cell.replace(
    // oxlint-disable-next-line no-control-regex -- Guard formulas after invisible characters and embedded line breaks.
    /(^|[\t\r\n])(?=[\p{Z}\p{Cf}\x00-\x08\x0B\x0C\x0E-\x1F]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}

export function exportsFor(table: string[][]) {
  let warning = false
  const safe = table.map((row) =>
    row.map((cell) => {
      const result = protect(cell)
      if (result !== cell) warning = true
      return result
    })
  )
  const serialize = (delimiter: string) =>
    safe.map((row) => serializeCsvRow(row, delimiter)).join("\r\n")
  return { csv: serialize(","), tsv: serialize("\t"), warning }
}
