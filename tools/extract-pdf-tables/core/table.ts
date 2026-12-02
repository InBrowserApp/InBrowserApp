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
  const ruled = grid.columns.filter(
    (column, index) =>
      (index !== 0 || column > first) &&
      (index !== grid.columns.length - 1 || column < last)
  )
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
    if (
      support >= threshold &&
      !boxes.some((box) => x > box.left && x < box.right)
    )
      start ??= x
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

function center(box: TextBox) {
  return (box.left + box.right) / 2
}

function splitBox(box: TextBox, cuts: number[]): TextBox[] {
  if (!cuts.some((cut) => cut > box.left && cut < box.right)) return [box]
  const words = [...box.text.matchAll(/\S+/gu)]
  if (words.length < 2) return [box]
  // PDF.js can return text from adjacent columns in one run. Estimate word
  // bounds inside that run when a divider crosses it.
  return words.map((match) => {
    const length = box.text.length
    const start = match.index / length
    const end = (match.index + match[0].length) / length
    const width = box.right - box.left
    return {
      ...box,
      text: match[0],
      left: box.left + width * (box.rtl ? 1 - end : start),
      right: box.left + width * (box.rtl ? 1 - start : end),
    }
  })
}

function joinLine(boxes: TextBox[]) {
  const directions: TextBox[][] = []
  for (const box of boxes) {
    const last = directions.at(-1)
    if (last && last[0]!.rtl === box.rtl) last.push(box)
    else directions.push([box])
  }
  const rtlRuns = directions.filter((run) => run[0]!.rtl).length
  const baseRtl =
    rtlRuns * 2 === directions.length
      ? boxes.filter((box) => box.rtl).length > boxes.length / 2
      : rtlRuns > directions.length / 2
  if (baseRtl) directions.reverse()
  const ordered = directions.flatMap((run) =>
    run[0]!.rtl ? run.reverse() : run
  )
  return ordered
    .map((box, i) => {
      const before = ordered[i - 1]
      // Adjacent runs commonly come from a font change or one glyph per run.
      const space =
        before &&
        Math.max(box.left - before.right, before.left - box.right) > 0.12
      return (space ? " " : "") + box.text
    })
    .join("")
}

function cellText(boxes: TextBox[]) {
  return lines(boxes)
    .map(({ boxes }) => joinLine(boxes))
    .join("\n")
}

function ruledRows(boxes: TextBox[], grid: Grid) {
  const bands: TextBox[][] = Array.from(
    { length: grid.rows.length + 1 },
    () => []
  )
  for (const box of boxes) bands[band(grid.rows, box.y)]!.push(box)
  const rows: TextBox[][] = []
  const edges = [-Infinity, ...grid.rows, Infinity]
  const shortestBand = Math.min(
    ...grid.rows.slice(1).map((end, i) => end - grid.rows[i]!)
  )
  for (const [index, group] of bands.entries()) {
    if (!group.length && (index === 0 || index === bands.length - 1)) continue
    const bandHeight = edges[index + 1]! - edges[index]!
    if (bandHeight <= shortestBand * 1.6) {
      rows.push(group)
      continue
    }
    // Tall ledger sections can contain separate records without row rules.
    // Keep tighter lines together when multiple cells wrap in one record.
    let row: TextBox[] = []
    let previousRecord: Line | undefined
    for (const line of lines(group)) {
      const columns = new Set(
        line.boxes.flatMap((box) =>
          splitBox(box, grid.columns).map((part) =>
            band(grid.columns, center(part))
          )
        )
      )
      const record = columns.size > 1
      if (
        record &&
        previousRecord &&
        line.y - previousRecord.y >=
          Math.max(line.height, previousRecord.height) * 1.85
      ) {
        rows.push(row)
        row = []
      }
      row.push(...line.boxes)
      if (record) previousRecord = line
    }
    rows.push(row)
  }
  return rows
}

export function buildTable(boxes: TextBox[], columns: number[], grid: Grid) {
  if (!boxes.length) return []
  const rowGroups =
    grid.columns.length >= 2 && grid.rows.length >= 2
      ? ruledRows(boxes, grid)
      : lines(boxes).map((line) => line.boxes)

  return rowGroups.map((row) => {
    const cells: TextBox[][] = Array.from(
      { length: columns.length + 1 },
      () => []
    )
    for (const box of row.flatMap((item) => splitBox(item, columns))) {
      cells[band(columns, center(box))]!.push(box)
    }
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
