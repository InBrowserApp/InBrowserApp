import { parseDecimalText } from "@workspace/localized-number"

export const fields = {
  frames: ["start", "end", "fps"],
  time: ["time"],
  reach: ["standing", "jump"],
} as const
export type Method = keyof typeof fields
export type Field = (typeof fields)[Method][number]
// Raw input stays editable. After a unit change, keep the unrounded
// measurement in seconds or centimeters until the next edit.
type Inputs = Record<Field, string | number> & {
  unit: string
  timeUnit: string
}
export const initial: Inputs = {
  start: "100",
  end: "160",
  fps: "120",
  time: "500",
  standing: "230",
  jump: "285",
  timeUnit: "ms",
  unit: "cm",
}
const g = 9.80665
const height = (seconds: number) => (100 * g * seconds ** 2) / 8

function scale(k: Field, input: Inputs) {
  if (k === "time") return input.timeUnit === "ms" ? 0.001 : 1
  return input.unit === "in" ? 2.54 : 1
}

function parse(raw: string, lang: string) {
  const parsed =
    raw.length > 48
      ? null
      : parseDecimalText(
          raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
          lang,
          { allowGrouping: false }
        )
  return parsed?.kind === "valid" ? Number(parsed.value) : NaN
}

export function changeUnit(
  input: Inputs,
  k: "timeUnit" | "unit",
  unit: string,
  lang: string
) {
  const next = { ...input, [k]: unit }
  for (const field of k === "timeUnit" ? fields.time : fields.reach) {
    const raw = input[field]
    if (typeof raw === "string") {
      const n = parse(raw.trim(), lang)
      if (n > 0) next[field] = n * scale(field, input)
    }
  }
  return next
}

export function displayInput(input: Inputs, k: Field, lang: string) {
  const value = input[k]
  return typeof value === "string"
    ? value
    : (value / scale(k, input)).toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 10,
      })
}

export function calculate(method: Method, input: typeof initial, lang: string) {
  const errors: Partial<
    Record<Field, "integer" | "positive" | "order" | "higher">
  > = {}
  const numbers: Partial<Record<Field, number>> = {}
  for (const k of fields[method]) {
    const value = input[k]
    if (typeof value === "number") {
      numbers[k] = value
      continue
    }
    const raw = value.trim()
    if (!raw) continue
    const frame = k === "start" || k === "end"
    const n = parse(raw, lang)
    if (
      frame &&
      (!Number.isSafeInteger(n) || n < 0 || !/^[+＋]?\p{Nd}+$/u.test(raw))
    )
      errors[k] = "integer"
    else if (!frame && !(n > 0)) errors[k] = "positive"
    else numbers[k] = method === "frames" ? n : n * scale(k, input)
  }
  const { start, end, fps, time, standing, jump } = numbers
  let cm: number,
    seconds: number | undefined,
    speed: number | undefined,
    range: number[] | undefined
  if (method === "reach") {
    if (standing && jump && jump <= standing) errors.jump = "higher"
    if (!standing || !jump || errors.jump) return { errors }
    cm = jump - standing
  } else {
    if (method === "frames") {
      if (start === undefined || end === undefined) return { errors }
      if (end <= start) errors.end = "order"
      if (!fps || errors.end) return { errors }
      const count = end - start
      seconds = count / fps
      range = [height((count - 1) / fps), height((count + 1) / fps)]
    } else {
      if (time === undefined) return { errors }
      seconds = time
    }
    cm = height(seconds)
    speed = (g * seconds) / 2
  }
  if (!Number.isFinite(cm) || cm < 1e-6 || cm > 1e9)
    return { errors, limit: true }
  return { errors, result: { cm, inches: cm / 2.54, seconds, speed, range } }
}
