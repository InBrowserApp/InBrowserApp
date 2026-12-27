import { parseDecimalText } from "@workspace/localized-number"

// Selected ISO 262 diameters and pitches in mm, coarse first.
const metric = [
  [2, 0.4, 0.25],
  [2.5, 0.45, 0.35],
  [3, 0.5, 0.35],
  [3.5, 0.6, 0.35],
  [4, 0.7, 0.5],
  [5, 0.8, 0.5],
  [6, 1, 0.75],
  [7, 1, 0.75],
  [8, 1.25, 1, 0.75],
  [10, 1.5, 1.25, 1],
  [12, 1.75, 1.5, 1.25],
  [14, 2, 1.5],
  [16, 2, 1.5],
  [18, 2.5, 2, 1.5],
  [20, 2.5, 2, 1.5],
  [22, 2.5, 2, 1.5],
  [24, 3, 2],
] as const
// Unified size, major diameter in inches, UNC and UNF threads per inch.
const unified = [
  ["#2", 0.086, 56, 64],
  ["#3", 0.099, 48, 56],
  ["#4", 0.112, 40, 48],
  ["#5", 0.125, 40, 44],
  ["#6", 0.138, 32, 40],
  ["#8", 0.164, 32, 36],
  ["#10", 0.19, 24, 32],
  ["#12", 0.216, 24, 28],
  ["1/4", 0.25, 20, 28],
  ["5/16", 0.3125, 18, 24],
  ["3/8", 0.375, 16, 24],
  ["7/16", 0.4375, 14, 20],
  ["1/2", 0.5, 13, 20],
  ["9/16", 0.5625, 12, 18],
  ["5/8", 0.625, 11, 18],
  ["3/4", 0.75, 10, 16],
  ["7/8", 0.875, 9, 14],
  ["1", 1, 8, 12],
] as const
function inchThreads(index: 2 | 3) {
  return unified.map((row) => ({
    name: row[0] + "-" + row[index],
    major: row[1],
    pitch: 1 / row[index],
  }))
}
export const threads = {
  metric: metric.flatMap(([major, ...pitches]) =>
    pitches.map((pitch) => ({
      name: "M" + major + " × " + pitch,
      major,
      pitch,
    }))
  ),
  UNC: inchThreads(2),
  UNF: inchThreads(3),
}
export type Series = keyof typeof threads

// US drill gauges, in inches. #1–#54 cover the selected thread range.
const numbered = [
  0.228, 0.221, 0.213, 0.209, 0.2055, 0.204, 0.201, 0.199, 0.196, 0.1935, 0.191,
  0.189, 0.185, 0.182, 0.18, 0.177, 0.173, 0.1695, 0.166, 0.161, 0.159, 0.157,
  0.154, 0.152, 0.1495, 0.147, 0.144, 0.1405, 0.136, 0.1285, 0.12, 0.116, 0.113,
  0.111, 0.11, 0.1065, 0.104, 0.1015, 0.0995, 0.098, 0.096, 0.0935, 0.089,
  0.086, 0.082, 0.081, 0.0785, 0.076, 0.073, 0.07, 0.067, 0.0635, 0.0595, 0.055,
]
const lettered = [
  0.234, 0.238, 0.242, 0.246, 0.25, 0.257, 0.261, 0.266, 0.272, 0.277, 0.281,
  0.29, 0.295, 0.302, 0.316, 0.323, 0.332, 0.339, 0.348, 0.358, 0.368, 0.377,
  0.386, 0.397, 0.404, 0.413,
]
const inchBits = [
  ...numbered.map((size, i) => ({ size, name: "#" + (i + 1) })),
  ...lettered.map((size, i) => ({ size, name: String.fromCharCode(65 + i) })),
  ...Array.from({ length: 63 }, (_, i) => {
    let n = i + 1
    let d = 64
    while (n % 2 === 0) {
      n /= 2
      d /= 2
    }
    return { size: n / d, name: n + "/" + d }
  }).filter((bit) => bit.size !== 0.25), // E and 1/4 inch are identical.
]

// Common metric drill increments change at 3 mm and 14 mm.
// https://en.wikipedia.org/wiki/Drill_bit_sizes#Metric_drill_bit_sizes
const metricBits = [
  ...Array.from({ length: 40 }, (_, i) => (20 + i) / 20),
  ...Array.from({ length: 110 }, (_, i) => (30 + i) / 10),
  ...Array.from({ length: 40 }, (_, i) => (56 + i) / 4),
].map((size) => ({ size, name: "" }))

export function calculate(
  series: Series,
  name: string,
  raw: string,
  lang: string
) {
  const thread = threads[series].find((t) => t.name === name)!
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  const target = parsed.kind === "valid" ? Number(parsed.value) : NaN
  if (!(target > 0 && target <= 100))
    return { thread, error: parsed.kind !== "empty" }
  const full = ((3 * Math.sqrt(3)) / 4) * thread.pitch
  const diameter = thread.major - (full * target) / 100
  const bits = series === "metric" ? metricBits : inchBits
  const nearby = bits
    .map((bit) => ({
      ...bit,
      height: ((thread.major - bit.size) / full) * 100,
    }))
    .filter((bit) => bit.height > 0 && bit.height <= 100)
    .sort((a, b) => Math.abs(a.height - target) - Math.abs(b.height - target))
    .slice(0, 3)
  return { thread, result: { diameter, nearby }, error: false }
}
