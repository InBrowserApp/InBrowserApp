const sizes = { a4: [210, 297], letter: [215.9, 279.4] } as const
export type Settings = {
  paper: keyof typeof sizes
  shape: "half" | "full"
  diameter: "120" | "150" | "180"
  step: "1" | "5"
  fill: boolean
}
export const initial: Settings = {
  paper: "a4",
  shape: "half",
  diameter: "150",
  step: "1",
  fill: true,
}
type Stroke = { path: string; weight: number; dashed: boolean }
type Label = {
  x: number
  y: number
  size: number
  text: string
  inner: boolean
}

// Millimeters from the upper-left corner. The zero ray points right.
export function layout(settings: Settings) {
  const [width, height] = sizes[settings.paper]
  const radius = Number(settings.diameter) / 2
  const full = settings.shape === "full"
  const step = Number(settings.step)
  const margin = 10
  const gap = 3
  const lip = 2.5
  const depth = full ? 2 * radius : radius + lip
  const capacity = Math.floor((height - 2 * margin + gap) / (depth + gap))
  const count = settings.fill ? capacity : 1
  const top = (height - count * depth - (count - 1) * gap) / 2
  const strokes: Stroke[] = []
  const labels: Label[] = []
  const cx = width / 2
  const left = cx - radius,
    right = cx + radius
  function line(path: string, weight: number, dashed = false) {
    strokes.push({ path, weight, dashed })
  }
  const arc = `A${radius} ${radius} 0 0 1`

  // Leave a solid center bridge after the windows have been cut out.
  const bridgeHalf = 4
  const windowRadius = radius - (full ? 16 : 21)
  const run = Math.sqrt(windowRadius ** 2 - bridgeHalf ** 2)
  function windowAt(y: number, sweep: number) {
    line(
      `M${cx - run} ${y}A${windowRadius} ${windowRadius} 0 0 ${sweep} ${cx + run} ${y}Z`,
      0.22,
      true
    )
  }

  for (let i = 0; i < count; i++) {
    const cy = top + radius + i * (depth + gap)
    const bottom = full ? `${arc} ${left} ${cy}` : `v${lip}H${left}`
    line(`M${left} ${cy}${arc} ${right} ${cy}${bottom}Z`, 0.25)
    line(
      `M${left} ${cy}H${right}M${cx} ${cy - 3}v5M${cx - 1.2} ${cy}a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0`,
      0.26
    )

    windowAt(cy - bridgeHalf, 1)
    if (full) windowAt(cy + bridgeHalf, 0)
    line(`M${cx - 10} ${cy - 32}h20v20h-20Z`, 0.22)
    labels.push({ text: "20 mm", x: cx, y: cy - 21, size: 3.1, inner: false })

    let ticks = ""
    for (let degree = 0; degree < (full ? 360 : 181); degree += step) {
      const angle = (degree * Math.PI) / 180
      const x = Math.cos(angle),
        y = -Math.sin(angle)
      const point = (r: number) =>
        `${(cx + r * x).toFixed(5)} ${(cy + r * y).toFixed(5)}`
      const major = degree % 10 === 0
      const length = major ? 6 : degree % 5 === 0 ? 4.3 : 2.5
      // Both horizontal ticks are already part of the baseline.
      if (degree % 180 !== 0)
        ticks += `M${point(radius)}L${point(radius - length)}`
      if (!major) continue
      function label(value: number, inner: boolean) {
        const r = radius - (inner ? 16.5 : 10.5)
        const size = inner ? 3.1 : 3.4
        labels.push({
          text: String(value),
          x: cx + r * x,
          // Keep the endpoint numbers above the horizontal reference line.
          y: cy + r * y + size * 0.35 - (degree % 180 === 0 ? 2.25 : 0),
          size,
          inner,
        })
      }
      label(full ? degree : 180 - degree, false)
      if (!full) label(degree, true)
    }
    line(ticks, 0.21)
  }
  return { width, height, count, capacity, strokes, labels }
}
export type Sheet = ReturnType<typeof layout>
