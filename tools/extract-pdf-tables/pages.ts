import type { PDFDocumentProxy } from "pdfjs-dist"
import { readGrid } from "./core/grid"
import { buildTable, tokensInArea } from "./core/table"
import { readPage, type TablePage } from "./pdf"
import type { Area } from "./types"

export function tableArea({ canvas, boxes: all }: TablePage, area: Area) {
  const boxes = tokensInArea(all, area)
  const grid = boxes.length
    ? readGrid(
        canvas
          .getContext("2d")!
          .getImageData(0, 0, canvas.width, canvas.height),
        area
      )
    : { rows: [], columns: [] }
  return { area, boxes, grid }
}

export type Part = { page: number; rows: string[][]; repeated: boolean }
export type Source = {
  pdf: PDFDocumentProxy
  page: number
  area: Area
  columns: number[]
  rows: string[][]
}

export async function readRange(
  { pdf, page, area, columns, rows }: Source,
  last: number,
  signal: AbortSignal,
  progress: (page: number) => void
) {
  const parts: Part[] = [{ page, rows, repeated: false }]
  const header = rows[0]!
  for (let i = page + 1; i <= last; i++) {
    progress(i)
    try {
      const next = await readPage(pdf, i, signal)
      signal.throwIfAborted()
      const selected = tableArea(next, area)
      next.canvas.width = 0
      if (!selected.boxes.length) return { kind: "emptyPage", page: i } as const
      const table = buildTable(selected.boxes, columns, selected.grid)
      const repeated =
        header.some(Boolean) &&
        header.every((value, col) => table[0]![col] === value)
      parts.push({ page: i, rows: table, repeated })
    } catch {
      return { kind: "failedPage", page: i } as const
    }
  }
  return { kind: "combined", parts } as const
}
