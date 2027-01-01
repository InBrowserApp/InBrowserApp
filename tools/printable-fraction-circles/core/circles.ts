export const denominators = Array.from({ length: 12 }, (_, i) => i + 1)
export const common = [1, 2, 3, 4, 6, 8]
export const defaults = {
  selected: common,
  labels: true,
  color: true,
  repeat: false,
  paper: "A4",
}

// Use the same color per denominator as the printable fraction strips.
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

// Millimeters, measured from the top left of the page.
export const radius = 40
export const stroke = 0.35
export const fontSize = 5
export function layout({
  selected,
  labels,
  color,
  repeat,
  paper,
}: typeof defaults) {
  const width = paper === "A4" ? 210 : 215.9
  const height = paper === "A4" ? 297 : 279.4
  const ordered = denominators.filter((n) => selected.includes(n))
  const pageCount = Math.ceil(ordered.length / 6)
  const pages = Array.from({ length: pageCount }, (_, page) =>
    Array.from(
      { length: repeat ? 6 : Math.min(6, ordered.length - page * 6) },
      (_, i) => {
        const n = ordered[(page * 6 + i) % ordered.length]!
        const x = width / 2 + (i % 2 === 0 ? -44 : 44)
        const y = height / 2 + (Math.floor(i / 2) - 1) * 88
        const lines: [number, number, number, number][] = []
        const texts: { x: number; y: number; text: string }[] = []
        if (n === 1 && labels) texts.push({ x, y: y + 1.8, text: "1" })
        const step = (2 * Math.PI) / n
        for (let k = 0; n > 1 && k < n; k++) {
          const a = step * k
          lines.push([x, y, x + radius * Math.sin(a), y - radius * Math.cos(a)])
          if (!labels) continue
          const cx = x + 28 * Math.sin(a + step / 2)
          const cy = y - 28 * Math.cos(a + step / 2)
          lines.push([cx - 3.5, cy, cx + 3.5, cy])
          texts.push(
            { x: cx, y: cy - 0.9, text: "1" },
            { x: cx, y: cy + 4.5, text: String(n) }
          )
        }
        return { n, x, y, lines, texts, fill: color ? colors[n - 1]! : null }
      }
    )
  )
  return { width, height, pages, labels }
}
