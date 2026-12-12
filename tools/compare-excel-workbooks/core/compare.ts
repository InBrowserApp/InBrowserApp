import { parseRange } from "@workspace/spreadsheet-export/range"
import { writeCsv } from "@workspace/record-csv"
import type { Messages } from "../types"

export type Cell = { value: string; formula?: string }
export type Book = Map<string, Map<string, Cell>>
export const changes = [
  "formula",
  "value",
  "addedCell",
  "removedCell",
  "addedSheet",
  "removedSheet",
] as const
export type Difference = {
  sheet: string
  kind: (typeof changes)[number]
  address?: string
  before?: Cell
  after?: Cell
}

export function compare(original: Book, updated: Book) {
  const result: Difference[] = []
  for (const sheet of new Set([...original.keys(), ...updated.keys()])) {
    const left = original.get(sheet)
    const right = updated.get(sheet)
    if (!left || !right) {
      result.push({ sheet, kind: left ? "removedSheet" : "addedSheet" })
      continue
    }
    const cells = []
    for (const address of new Set([...left.keys(), ...right.keys()])) {
      const before = left.get(address)
      const after = right.get(address)
      let kind: Difference["kind"]
      if (!before) kind = "addedCell"
      else if (!after) kind = "removedCell"
      else if (before.formula !== after.formula) kind = "formula"
      else if (before.value !== after.value) kind = "value"
      else continue
      cells.push({
        position: parseRange(address)!.s,
        diff: { sheet, kind, address, before, after },
      })
    }
    cells.sort(
      (a, b) => a.position.r - b.position.r || a.position.c - b.position.c
    )
    for (const cell of cells) result.push(cell.diff)
  }
  return result
}

export function csvReport(differences: Difference[], m: Messages) {
  return writeCsv(
    [
      m.sheet,
      m.address,
      m.kind,
      m.beforeFormula,
      m.afterFormula,
      m.beforeValue,
      m.afterValue,
    ],
    differences.map(({ sheet, address, kind, before, after }) => [
      sheet,
      address ?? "",
      m[kind],
      before?.formula ?? "",
      after?.formula ?? "",
      before?.value ?? "",
      after?.value ?? "",
    ]),
    /^(?:[=+@\t\r\n]|-(?!\d+(?:\.\d+)?(?:e[+-]?\d+)?$))/i
  )
}
