export const paperSizes = { a4: [297, 210], letter: [279.4, 215.9] } as const
export const marks = {
  mm: { name: "1 mm", unit: "cm", divisions: 10 },
  half: { name: "5 mm", unit: "cm", divisions: 2 },
  sixteenth: { name: "1/16 in", unit: "in", divisions: 16 },
  eighth: { name: "1/8 in", unit: "in", divisions: 8 },
} as const
export type Settings = {
  paper: keyof typeof paperSizes
  marks: keyof typeof marks
  strips: number
}
const stripsPerPage = 6
export const initial: Settings = {
  paper: "a4",
  marks: "mm",
  strips: stripsPerPage,
}
export const pageCount = (n: number) => Math.ceil(n / stripsPerPage)
export function measure(key: Settings["marks"], strips: number) {
  const marking = marks[key]
  const metric = marking.unit === "cm"
  const perStrip = metric ? 25 : 10
  return {
    ...marking,
    metric,
    perStrip,
    span: perStrip * (metric ? 10 : 25.4),
    length: perStrip * strips,
  }
}

type Label = {
  x: number
  y: number
  size: number
  text: string
  anchor: "start" | "middle" | "end"
}
type Stroke = { path: string; weight: number; gray: number }
function tickHeight(step: number, divisions: number) {
  if (step % divisions === 0) return 7
  if ((step * 2) % divisions === 0) return 5
  if ((step * 4) % divisions === 0) return 4
  if ((step * 8) % divisions === 0) return 3.2
  return 2.4
}

// All distances, including type sizes and stroke widths, are millimeters.
export function sheet(settings: Settings, page: number) {
  const { paper, strips } = settings
  const [width, height] = paperSizes[paper]
  const { divisions, unit, metric, length, perStrip, span, name } = measure(
    settings.marks,
    strips
  )
  const tab = 5
  const left = (width - span - tab) / 2
  const end = left + span
  const check = metric ? 100 : 101.6
  const labels: Label[] = []
  const strokes: Stroke[] = []
  function label(
    x: number,
    y: number,
    text: string,
    size = 3.4,
    anchor: Label["anchor"] = "middle"
  ) {
    labels.push({ x, y, text, size, anchor })
  }
  function stroke(path: string, weight: number, gray = 0) {
    strokes.push({ path, weight, gray })
  }
  stroke(`M${left} 16v6m0 -3h${check}m0 -3v6`, 0.25)
  label(left + check / 2, 15, metric ? "100 mm" : "4 in")
  label(left + 132, 19, "100%", 4.2)
  label(left + 192, 19, `${length} ${unit}   /   ${name}`)
  label(end + tab, 19, `${page + 1} / ${pageCount(strips)}`, 3.4, "end")

  const first = page * stripsPerPage
  for (
    let index = first;
    index < Math.min(strips, first + stripsPerPage);
    index++
  ) {
    const y = 31 + (index - first) * 28.5
    const final = index === strips - 1
    const cut = final ? span : span + tab
    stroke(`M${left} ${y}h${cut}v22h-${cut}Z`, 0.23)
    if (!final) {
      let hatch = ""
      for (let j = 0; j < 9; j++)
        hatch += `M${end + 0.5} ${y + 4.8 + j * 2.05}l4 -4`
      stroke(hatch, 0.18, 0.52)
      stroke(`M${end} ${y}v7m0 1v2m0 1v2m0 1v2m0 1v5`, 0.3)
    }
    const count = perStrip * divisions
    let ticks = ""
    for (let i = 1; i < count; i++) {
      const x = Number((left + (i * span) / count).toFixed(5))
      const h = tickHeight(i, divisions)
      ticks += `M${x} ${y}v${h}M${x} ${y + 22}v-${h / 2}`
    }
    stroke(ticks, 0.19)
    // At each seam only the following strip carries the number.
    const start = index * perStrip
    const size = metric ? 3.3 : 4.1
    label(left + 0.75, y + 12.4, String(start), size, "start")
    for (let i = 1; i < perStrip; i++)
      label(left + (i * span) / perStrip, y + 12.4, String(start + i), size)
    if (final) label(end - 0.75, y + 12.4, String(length), size, "end")
    label(left + 3, y + 17.1, unit, 2.8, "start")
    label(end - 3, y + 17.1, `${index + 1} / ${strips}`, 2.6, "end")
  }
  return { width, height, labels, strokes }
}
