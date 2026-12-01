export type Axis = "columns" | "rows"
export type Cell = { row: number; column: number }
export type Area = { name: string; start: Cell; end: Cell }
export type Layout = {
  columns: string[]
  rows: string[]
  columnGap: string
  rowGap: string
  areas: Area[]
}

export const flexibleTrack = "minmax(0, 1fr)"
export const trackCounts = Array.from({ length: 12 }, (_, index) => index + 1)

const number = String.raw`(?:\d+(?:\.\d+)?|\.\d+)`
const fixedTrack = `(?:0(?:\\.0+)?|\\.0+|${number}(?:px|rem|em|ch|vw|vh|%)|auto|min-content|max-content)`
const singleTrack = `(?:${fixedTrack}|${number}fr)`
const cssSpace = String.raw`[\t\r\n\f ]*`
const trackPattern = new RegExp(
  String.raw`^(?:${singleTrack}|minmax\(${cssSpace}${fixedTrack}${cssSpace},${cssSpace}${singleTrack}${cssSpace}\))$`,
  "i"
)
const gapPattern = new RegExp(`^${number}$`)
const reservedNames =
  /^(?:auto|span|inherit|initial|unset|revert|revert-layer|default)$/i

export function trackValue(value: string) {
  const trimmed = value.trim()
  return trackPattern.test(trimmed) ? trimmed : undefined
}

export function gapValue(value: string) {
  if (value === "") return 0
  const amount = Number(value)
  return gapPattern.test(value) && Number.isFinite(amount) ? amount : undefined
}

function area(
  name: string,
  top: number,
  left: number,
  bottom: number,
  right: number
): Area {
  return {
    name,
    start: { row: top, column: left },
    end: { row: bottom, column: right },
  }
}

export const presets = {
  pagePreset: {
    columns: Array<string>(3).fill(flexibleTrack),
    rows: ["48px", "minmax(120px, 1fr)", "40px"],
    columnGap: "12",
    rowGap: "12",
    areas: [
      area("header", 1, 1, 1, 3),
      area("sidebar", 2, 1, 2, 1),
      area("main", 2, 2, 2, 3),
      area("footer", 3, 1, 3, 3),
    ],
  },
  cardsPreset: {
    columns: Array<string>(3).fill(flexibleTrack),
    rows: Array<string>(2).fill(flexibleTrack),
    columnGap: "12",
    rowGap: "12",
    areas: Array.from({ length: 6 }, (_, index) => {
      const row = Math.floor(index / 3) + 1
      const column = (index % 3) + 1
      return area(`card-${index + 1}`, row, column, row, column)
    }),
  },
  emptyPreset: {
    columns: Array<string>(3).fill(flexibleTrack),
    rows: Array<string>(3).fill(flexibleTrack),
    columnGap: "12",
    rowGap: "12",
    areas: [],
  },
} satisfies Record<string, Layout>

export function resizeGrid(layout: Layout, axis: Axis, count: number): Layout {
  const tracks = Array.from(
    { length: count },
    (_, index) => layout[axis][index] ?? flexibleTrack
  )
  const coordinate = axis === "rows" ? "row" : "column"
  const areas = layout.areas
    .filter(({ start }) => start[coordinate] <= count)
    .map((area) => ({
      ...area,
      end: { ...area.end, [coordinate]: Math.min(area.end[coordinate], count) },
    }))
  return { ...layout, [axis]: tracks, areas }
}

export function areaAt(areas: Area[], { row, column }: Cell) {
  return areas.find(
    ({ start, end }) =>
      row >= start.row &&
      row <= end.row &&
      column >= start.column &&
      column <= end.column
  )
}

export function createArea(areas: Area[], a: Cell, b: Cell): Area | undefined {
  const top = Math.min(a.row, b.row)
  const bottom = Math.max(a.row, b.row)
  const left = Math.min(a.column, b.column)
  const right = Math.max(a.column, b.column)
  if (
    areas.some(
      ({ start, end }) =>
        start.row <= bottom &&
        end.row >= top &&
        start.column <= right &&
        end.column >= left
    )
  )
    return undefined

  let number = 1
  while (areas.some(({ name }) => name === `area-${number}`)) number++
  return area(`area-${number}`, top, left, bottom, right)
}

export function areaNameFor(name: string, areas: Area[], current: string) {
  const trimmed = name.trim()
  if (
    !/^[\p{L}_][\p{L}\p{M}\p{N}_-]*$/u.test(trimmed) ||
    reservedNames.test(trimmed) ||
    areas.some(({ name }) => name !== current && name === trimmed)
  )
    return undefined
  return trimmed
}

export function trackList(tracks: string[]) {
  const [first] = tracks
  return tracks.length > 1 && tracks.every((track) => track === first)
    ? `repeat(${tracks.length}, ${first})`
    : tracks.join(" ")
}

export function gapCss(row: number, column: number) {
  return row === column ? `${row}px` : `${row}px ${column}px`
}

export function gridCode(layout: Layout) {
  const rows = layout.rows.map(trackValue)
  const columns = layout.columns.map(trackValue)
  const rowGap = gapValue(layout.rowGap)
  const columnGap = gapValue(layout.columnGap)
  if (
    !rows.every((track) => track !== undefined) ||
    !columns.every((track) => track !== undefined) ||
    rowGap === undefined ||
    columnGap === undefined
  )
    return undefined

  const ordered = layout.areas
    .slice()
    .sort(
      (a, b) => a.start.row - b.start.row || a.start.column - b.start.column
    )
  const matrix = rows.map((_, row) =>
    columns
      .map(
        (_, column) =>
          areaAt(ordered, { row: row + 1, column: column + 1 })?.name ?? "."
      )
      .join(" ")
  )
  const template = ordered.length
    ? ["  grid-template-areas:", ...matrix.map((row) => `    "${row}"`)].join(
        "\n"
      ) + ";\n"
    : ""
  const rules = ordered.map(
    ({ name }) => `.layout__${name} { grid-area: ${name}; }`
  )
  const css = [
    ".layout {\n",
    "  display: grid;\n",
    `  grid-template-columns: ${trackList(columns)};\n`,
    `  grid-template-rows: ${trackList(rows)};\n`,
    `  gap: ${gapCss(rowGap, columnGap)};\n`,
    template,
    "}",
    ...rules.map((rule) => `\n\n${rule}`),
  ].join("")
  const elements = ordered.map(
    ({ name }) => `  <div class="layout__${name}">${name}</div>`
  )
  return {
    css,
    html: ['<div class="layout">', ...elements, "</div>"].join("\n"),
  }
}
