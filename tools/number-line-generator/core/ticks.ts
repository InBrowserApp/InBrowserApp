export const steps = [
  "1",
  "2",
  "5",
  "10",
  "1/2",
  "1/3",
  "1/4",
  "1/5",
  "1/6",
  "1/8",
  "1/10",
]
export const initial = { start: "0", intervals: 10, step: "1", labels: "all" }
function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a
}
function fraction(n: number, d: number) {
  const g = gcd(Math.abs(n), d)
  return String(n / g).replace("-", "−") + (g === d ? "" : "/" + d / g)
}
const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"
export function diagram({ start, step, intervals, labels }: typeof initial) {
  const input = start
    .replace(/[\u061c\u200e\u200f\u2066-\u2069]/g, "")
    .trim()
    .replace(/^[−－]/, "-")
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (c) => String(digits.indexOf(c) % 10))
  if (!/^[+-]?\d+$/.test(input) || Math.abs(Number(input)) > 100) return null
  const [unit, denominator = 1] = step.split("/").map(Number)
  const first = Number(input) * denominator
  const ticks = Array.from({ length: intervals + 1 }, (_, i) => {
    const value = fraction(first + i * unit!, denominator)
    const show =
      labels === "all" || (labels === "ends" && (i === 0 || i === intervals))
    return { x: 60 + (i * 980) / intervals, value, show }
  })
  const lines: [number, number, number, number][] = [
    [16, 38, 1084, 38],
    [16, 38, 33, 27],
    [16, 38, 33, 49],
    [1084, 38, 1067, 27],
    [1084, 38, 1067, 49],
  ]
  const text: { x: number; y: number; label: string }[] = []
  const compact = ticks.every(
    (t) => !t.show || t.value.split("/")[0]!.length <= 2
  )
  const gaps = labels === "all" ? intervals : 1
  const size = gaps > 14 ? 18 : gaps > 10 ? 24 : compact ? 44 : 30
  for (const { x, value, show } of ticks) {
    lines.push([x, 24, x, 52])
    if (!show) continue
    const [num, den] = value.split("/")
    if (den) {
      const half = size * (Math.max(num!.length, den.length) * 0.29 + 0.06)
      const y = 60 + size
      lines.push([x - half, y, x + half, y])
      text.push(
        { x, y: y - size * 0.2, label: num! },
        { x, y: y + size, label: den }
      )
    } else text.push({ x, y: 60 + size * 0.85, label: value })
  }
  return { ticks, lines, text, size }
}
export type Diagram = NonNullable<ReturnType<typeof diagram>>
