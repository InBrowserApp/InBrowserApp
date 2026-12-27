export const denominators = Array.from({ length: 11 }, (_, i) => i + 2)
export const common = [2, 3, 4, 6, 8, 10, 12]
export const defaults = {
  selected: common,
  labels: true,
  color: true,
  paper: "A4",
}

// All coordinates are millimeters from the top left of the fraction wall.
export const width = 180
export const rowHeight = 20
export const fontSize = 7
export const stroke = 0.35
const colors = [
  [225, 232, 240],
  [254, 188, 182],
  [255, 210, 146],
  [255, 235, 143],
  [210, 236, 149],
  [160, 230, 196],
  [147, 226, 230],
  [166, 209, 255],
  [192, 194, 255],
  [222, 190, 252],
  [249, 190, 226],
  [250, 208, 177],
] as const

export function strips({ selected, color, labels }: typeof defaults) {
  const rows = [1, ...denominators.filter((n) => selected.includes(n))]
  const height = rows.length * rowHeight
  const lines: [number, number, number, number][] = []
  const texts: { x: number; y: number; text: string }[] = []
  const bands = rows.map((n, i) => {
    const y = i * rowHeight
    lines.push([0, y, width, y])
    for (let j = 0; j < n; j++) {
      const x = (width * j) / n
      lines.push([x, y, x, y + rowHeight])
      if (!labels) continue
      const center = (width * (j + 0.5)) / n
      texts.push({ x: center, y: y + (n === 1 ? 12.5 : 8.5), text: "1" })
      if (n > 1) {
        lines.push([center - 5, y + 10, center + 5, y + 10])
        texts.push({ x: center, y: y + 17, text: String(n) })
      }
    }
    return { n, y, fill: color ? colors[n - 1]! : null }
  })
  lines.push([width, 0, width, height], [0, height, width, height])
  return { bands, lines, texts, height }
}
