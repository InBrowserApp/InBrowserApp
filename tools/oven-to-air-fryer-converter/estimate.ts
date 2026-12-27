import { parseDecimalText } from "@workspace/localized-number"

export const limits = { C: [100, 250], F: [212, 482] } as const
type Scale = keyof typeof limits
export type Field = Scale | "start" | "end"
export type Inputs = {
  scale: Scale
  temperature: string
  start: string
  end: string
}
type ErrorKey = "tempError" | "timeError" | "orderError"

function dial(degrees: number) {
  return Math.round(degrees / 5) * 5
}

export function estimate(
  { scale, temperature, start, end }: Inputs,
  lang: string
) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(field: Field, raw: string) {
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return
    const temp = field === "C" || field === "F"
    const [low, high] = temp ? limits[field] : ([1, 180] as const)
    const value =
      parsed.kind === "valid" &&
      (temp ? /^\d+(?:\.\d?)?$/ : /^\d+$/).test(parsed.value)
        ? Number(parsed.value)
        : NaN
    if (value >= low && value <= high) return value
    errors[field] = temp ? "tempError" : "timeError"
    return undefined
  }
  const oven = read(scale, temperature)
  const from = read("start", start)
  const to = read("end", end)
  if (from && to && to < from) errors.end = "orderError"
  if (!oven) return { errors }
  const f = scale === "F" ? oven : oven * 1.8 + 32
  const c = scale === "C" ? oven : (oven - 32) / 1.8
  const original = { C: c, F: f }
  if (!from || errors.end) return { errors, original }

  // Derive both dials from the unrounded temperature, not from one another.
  const adjusted = f - 25
  const minutes = Math.round(from * 0.8)
  return {
    errors,
    original,
    result: {
      C: dial((adjusted - 32) / 1.8),
      F: dial(adjusted),
      from,
      to,
      start: minutes,
      end: to && Math.round(to * 0.8),
      turn: minutes > 1 ? Math.round(minutes / 2) : undefined,
    },
  }
}
