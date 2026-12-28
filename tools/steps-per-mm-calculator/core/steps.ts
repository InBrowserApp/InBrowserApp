import { parseDecimalText } from "@workspace/localized-number"

export const sample = {
  full: "200",
  micro: "16",
  pitch: "2",
  teeth: "20",
  lead: "8",
  thread: "2",
  starts: "4",
}
export type Inputs = typeof sample
export type Field = keyof Inputs
export const fields = {
  belt: ["pitch", "teeth"],
  known: ["lead"],
  derive: ["thread", "starts"],
} as const
export type Mode = keyof typeof fields

export function isCount(key: Field) {
  return (
    key === "full" || key === "micro" || key === "teeth" || key === "starts"
  )
}

export function calculate(input: Inputs, mode: Mode, lang: string) {
  const values = {
    full: 0,
    micro: 0,
    pitch: 0,
    teeth: 0,
    lead: 0,
    thread: 0,
    starts: 0,
  }
  let incomplete = false
  for (const key of ["full", "micro", ...fields[mode]] as const) {
    if (input[key].length > 128) return { error: "range", field: key } as const
    const text = input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind === "empty") {
      incomplete = true
      continue
    }
    const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
    if (isCount(key)) {
      if (
        parsed.kind !== "valid" ||
        !/^\+?\d+(?:\.0*)?$/.test(parsed.value) ||
        !Number.isSafeInteger(n) ||
        n <= 0
      )
        return { error: "integer", field: key } as const
    } else if (!Number.isFinite(n) || n <= 0) {
      return { error: "positive", field: key } as const
    }
    values[key] = n
  }
  if (incomplete) return { error: "empty" } as const
  const pulses = values.full * values.micro
  const travel =
    mode === "belt"
      ? values.pitch * values.teeth
      : mode === "derive"
        ? values.thread * values.starts
        : values.lead
  const steps = pulses / travel
  const resolution = 1000 / steps
  if (
    !Number.isSafeInteger(pulses) ||
    ![steps, travel, resolution].every((n) => n > 0 && Number.isFinite(n))
  )
    return { error: "range" } as const
  return { steps, travel, pulses, resolution } as const
}

export function format(value: number, lang: string) {
  return value.toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: Number.isInteger(value) ? 16 : 12,
  })
}
