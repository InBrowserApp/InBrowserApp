import { parseNumber } from "@workspace/localized-number"

export const fields = ["speed", "reaction", "deceleration"] as const
export type Values = Record<(typeof fields)[number], string>
export const units = { "km/h": 1 / 3.6, mph: 0.44704 }
export type Unit = keyof typeof units

export function calculate(input: Values, unit: Unit, lang: string) {
  const errors: Partial<Record<keyof Values, "nonnegative" | "positive">> = {}
  function read(key: keyof Values) {
    const raw = input[key].replace(/[０-９．，＋－]/g, (c) =>
      c.normalize("NFKC")
    )
    const number = parseNumber(raw, lang)
    if (number.kind === "empty") return
    const reaction = key === "reaction"
    if (
      number.kind === "invalid" ||
      number.value < 0 ||
      (!reaction && number.value === 0)
    ) {
      errors[key] = reaction ? "nonnegative" : "positive"
      return
    }
    return number.value || 0
  }
  const speed = read("speed")
  const t = read("reaction")
  const a = read("deceleration")
  if (!speed || t === undefined || !a) return { errors }
  const v = speed * units[unit]
  const thinking = v * t
  const braking = (v * v) / (2 * a)
  const total = thinking + braking
  const time = t + v / a
  if (
    !braking ||
    (t > 0 && !thinking) ||
    !Number.isFinite(total / 0.3048 + time)
  )
    return { errors, range: true }
  return { errors, result: { total, thinking, braking, time } }
}
