import { parseDecimalText } from "@workspace/localized-number"

export const factors = {
  speed: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, mph: 0.44704 },
  height: { m: 1, ft: 0.3048 },
  angle: { "°": 1 },
} as const
export type Field = keyof typeof factors
export type Units = { [K in Field]: keyof (typeof factors)[K] }
type Reading = { text: string; factor: number }
const g = 9.81

export function read(input: Reading, unit: number, lang: string) {
  const raw = input.text.trim().replace(/^−/, "-")
  if (!raw) return { text: input.text, value: null }
  const parsed =
    raw.length <= 24 && !/[eE]/.test(raw)
      ? parseDecimalText(raw, lang, { allowGrouping: false })
      : null
  if (parsed?.kind !== "valid") return { text: input.text, value: NaN }
  const value = Number(parsed.value) * input.factor || 0
  const text =
    input.factor === unit
      ? input.text
      : (value / unit).toLocaleString(lang, {
          maximumSignificantDigits: 10,
          useGrouping: false,
        })
  return { text, value }
}

export function flight(speed: number, angle: number, height: number) {
  const radians = (angle * Math.PI) / 180
  const vx = Math.abs(angle) === 90 ? 0 : speed * Math.cos(radians)
  const vy = speed * Math.sin(radians)
  const vertical = Math.sqrt(vy * vy + 2 * g * height)
  // Rationalize the downward root to avoid cancellation near the ground.
  const time = vy < 0 ? (2 * height) / (vertical - vy) : (vy + vertical) / g
  const peak = height + Math.max(0, vy) ** 2 / (2 * g)
  const range = vx * time
  const landing = Math.sqrt(speed * speed + 2 * g * height)
  const curvature = (g * time * time) / 2
  return { time, peak, range, landing, height, curvature }
}

export function position(
  { time, range, height, curvature }: ReturnType<typeof flight>,
  fraction: number
) {
  // Factoring out the landing root keeps the endpoint exactly on the ground.
  return {
    at: time * fraction,
    x: range * fraction,
    y: (1 - fraction) * (height + curvature * fraction),
  }
}
