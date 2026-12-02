import type { Area, Grid, TextBox } from "../types"

type Line = { y: number; height: number; boxes: TextBox[] }

function lines(boxes: TextBox[]) {
  const result: Line[] = []
  for (const box of boxes.slice().sort((a, b) => a.y - b.y)) {
    const last = result.at(-1)
    if (last && box.y - last.y <= Math.max(box.height, last.height) * 0.48) {
      last.boxes.push(box)
    } else {
      result.push({ y: box.y, height: box.height, boxes: [box] })
    }
  }
  for (const row of result) row.boxes.sort((a, b) => a.left - b.left)
  return result
}

export function tokensInArea(boxes: TextBox[], area: Area) {
  return boxes.filter(({ left, right, y }) => {
    const center = (left + right) / 2
    return (
      center >= area.x &&
      center <= area.x + area.width &&
      y >= area.y &&
      y <= area.y + area.height
    )
  })
}

export function suggestColumns(boxes: TextBox[], area: Area, grid: Grid) {
  if (!boxes.length) return []
  const first = Math.min(...boxes.map((box) => (box.left + box.right) / 2))
  const last = Math.max(...boxes.map((box) => (box.left + box.right) / 2))
  const ruled = grid.columns.filter((column) => column > first && column < last)
  if (ruled.length) return ruled

  const rows = lines(boxes)
  const gaps = rows.flatMap(({ boxes }) =>
    boxes.slice(1).flatMap((box, i) => {
      const start = boxes[i]!.right
      return box.left - start >= area.width * 0.018 ? [[start, box.left]] : []
    })
  )
  const columns: number[] = []
  const samples = 180
  const threshold = Math.max(1, Math.ceil(rows.length * 0.5))
  let start: number | null = null
  for (let i = 0; i <= samples; i++) {
    const x = area.x + (area.width * i) / samples
    const support = gaps.filter(
      ([left, right]) => x > left! && x < right!
    ).length
    if (support >= threshold) start ??= x
    else if (start !== null) {
      columns.push((start + x - area.width / samples) / 2)
      start = null
    }
  }
  return columns
}

function band(cuts: number[], value: number) {
  const index = cuts.findIndex((cut) => value < cut)
  return index === -1 ? cuts.length : index
}

function cellText(boxes: TextBox[]) {
  return lines(boxes)
    .map(({ boxes }) => boxes.map((box) => box.text).join(" "))
    .join("\n")
}

export function buildTable(boxes: TextBox[], columns: number[], grid: Grid) {
  if (!boxes.length) return []
  const rowGroups =
    grid.columns.length >= 2 && grid.rows.length >= 2
      ? Array.from({ length: grid.rows.length + 1 }, (_, i) =>
          boxes.filter((box) => band(grid.rows, box.y) === i)
        )
      : lines(boxes).map((line) => line.boxes)

  return rowGroups
    .filter((row) => row.length)
    .map((row) => {
      const cells: TextBox[][] = Array.from(
        { length: columns.length + 1 },
        () => []
      )
      for (const box of row)
        cells[band(columns, (box.left + box.right) / 2)]!.push(box)
      return cells.map(cellText)
    })
}

export function insertDivider(columns: number[], area: Area) {
  const edges = [area.x, ...columns, area.x + area.width]
  const widest = edges
    .slice(1)
    .reduce(
      (best, end, i) =>
        end - edges[i]! > edges[best + 1]! - edges[best]! ? i : best,
      0
    )
  return [
    ...edges.slice(1, widest + 1),
    (edges[widest]! + edges[widest + 1]!) / 2,
    ...columns.slice(widest),
  ]
}
