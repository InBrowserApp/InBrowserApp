import { parseNumber } from "@workspace/localized-number"

export const road = {
  front: "50 34",
  rear: "11 12 13 14 15 17 19 21 23 25 28",
  wheel: "2130",
  cadence: "90",
}
export const mtb = {
  front: "32",
  rear: "10 12 14 16 18 21 24 28 33 39 45 51",
  wheel: "2300",
  cadence: "80",
}
export const blank = { front: "", rear: "", wheel: "", cadence: "" }
export type Unit = "km/h" | "mph"
type Input = typeof road
type Key = keyof Input
export function calculate(input: Input, lang: string, unit: Unit) {
  const errors: Partial<Record<Key, boolean>> = {}
  function whole(text: string, min: number, max: number) {
    const normalized = text
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    const n = parseNumber(normalized, lang)
    return n.kind === "valid" &&
      Number.isInteger(n.value) &&
      n.value >= min &&
      n.value <= max
      ? n.value
      : 0
  }
  function teeth(k: "front" | "rear", max: number) {
    const raw = input[k].trim()
    if (!raw) return
    const parts = raw.split(/[\s,，،;；/]+/u)
    if (parts.length <= max) {
      const values = parts.map((p) =>
        /^\p{Nd}{1,3}$/u.test(p) ? whole(p, 5, 150) : 0
      )
      if (!values.includes(0) && new Set(values).size === values.length)
        return values
    }
    errors[k] = true
    return undefined
  }
  function measurement(k: "wheel" | "cadence", min: number, max: number) {
    const raw = input[k].trim()
    if (!raw) return
    if (!/[eE]/.test(raw)) {
      const n = whole(raw, min, max)
      if (n) return n
    }
    errors[k] = true
    return undefined
  }
  const front = teeth("front", 3),
    rear = teeth("rear", 14)
  const wheel = measurement("wheel", 500, 4000),
    cadence = measurement("cadence", 1, 300)
  if (!front || !rear || !wheel || !cadence) return { errors }
  const rows = front
    .flatMap((f) =>
      rear.map((r) => {
        const ratio = f / r
        const rollout = (f * wheel) / (r * 1000)
        const inches = (ratio * wheel) / (Math.PI * 25.4)
        const speed =
          (f * wheel * cadence * 60) /
          (r * (unit === "km/h" ? 1_000_000 : 1_609_344))
        return { f, r, ratio, rollout, inches, speed }
      })
    )
    .sort((a, b) => a.ratio - b.ratio)
  const low = rows[0]!,
    high = rows.at(-1)!
  return { errors, rows, range: (high.f * low.r) / (high.r * low.f) }
}
