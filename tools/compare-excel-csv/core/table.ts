export type Column = { id: string; name: string }
export type RecordRow = { number: number; cells: string[] }
export type Sheet = { name: string; columns: Column[]; rows: RecordRow[] }

export function toSheet(name: string, input: string[][]): Sheet {
  const populated = input.flatMap((cells, index) =>
    cells.some((cell) => cell.trim()) ? [{ number: index + 1, cells }] : []
  )
  const [first, ...rows] = populated
  if (!first) return { name, columns: [], rows }

  const width = rows.reduce(
    (maximum, row) => Math.max(maximum, row.cells.length),
    first.cells.length
  )
  const seen = new Map<string, number>()
  const columns = Array.from({ length: width }, (_, index) => {
    const header = first.cells[index]?.trim() ?? ""
    if (!header)
      return { id: JSON.stringify([null, index]), name: `#${index + 1}` }
    const occurrence = (seen.get(header) ?? 0) + 1
    seen.set(header, occurrence)
    return {
      id: JSON.stringify([header, occurrence]),
      name: header,
    }
  })
  return { name, columns, rows }
}

export function columnNames(columns: Pick<Column, "name">[]): string[] {
  const reserved = new Set(columns.map(({ name }) => name))
  const used = new Set<string>()
  return columns.map(({ name }) => {
    let label = name
    if (used.has(label)) {
      let suffix = 2
      do {
        label = `${name} (${suffix++})`
      } while (reserved.has(label) || used.has(label))
    }
    used.add(label)
    return label
  })
}

const preferred = [
  "sku",
  "orderid",
  "ordernumber",
  "id",
  "productid",
  "customerid",
  "itemid",
  "articlenumber",
  "artikelnummer",
  "bestellnummer",
  "订单号",
  "訂單號",
]

function uniqueColumn(names: string[], name: string | undefined) {
  if (!name) return -1
  const index = names.indexOf(name)
  return index === names.lastIndexOf(name) ? index : -1
}

export function chooseKeys(
  original: Sheet,
  updated: Sheet,
  originalChoice?: number,
  updatedChoice?: number
): readonly [number, number] {
  const normalize = (sheet: Sheet) =>
    sheet.columns.map(({ name }) => name.toLowerCase().replace(/[\s_-]/g, ""))
  const before = normalize(original)
  const after = normalize(updated)
  if (originalChoice !== undefined) {
    return [
      originalChoice,
      updatedChoice ?? uniqueColumn(after, before[originalChoice]),
    ]
  }
  if (updatedChoice !== undefined) {
    return [uniqueColumn(before, after[updatedChoice]), updatedChoice]
  }
  for (const name of preferred) {
    const left = uniqueColumn(before, name)
    const right = uniqueColumn(after, name)
    if (left >= 0 && right >= 0) return [left, right]
  }
  return [-1, -1]
}
