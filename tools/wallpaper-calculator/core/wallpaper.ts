/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const examples = {
  cm: {
    width: "400",
    length: "300",
    height: "240",
    rollWidth: "53",
    rollLength: "1005",
    trim: "10",
    repeat: "0",
  },
  in: {
    width: "144",
    length: "120",
    height: "96",
    rollWidth: "20.5",
    rollLength: "396",
    trim: "4",
    repeat: "0",
  },
}
export type Field = keyof typeof examples.cm
type ErrorKey = "invalid" | "positive" | "nonnegative"
// Keep exact cut and strip boundaries for decimal dimensions.
const D = Decimal.clone({ precision: 64 })

export function estimate(
  input: Record<Field, string>,
  room: boolean,
  lang: string
) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    const optional = key === "trim" || key === "repeat"
    if (!text) return optional ? new D(0) : undefined
    const parsed =
      text.length > 12 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (optional ? value.lt(0) : value.lte(0)) {
      errors[key] = optional ? "nonnegative" : "positive"
      return
    }
    return value
  }
  const width = read("width"),
    height = read("height"),
    length = room ? read("length") : undefined
  const rollWidth = read("rollWidth"),
    rollLength = read("rollLength"),
    trim = read("trim"),
    repeat = read("repeat")
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 12 })
  function show(n?: Decimal) {
    return n && format.format(n.toFixed() as `${number}`)
  }
  let strips, spacing, perRoll
  if (width && rollWidth) {
    const across = width.div(rollWidth).ceil()
    if (!room) strips = across
    else if (length) strips = across.plus(length.div(rollWidth).ceil()).times(2)
  }
  const cut = height && trim ? height.plus(trim) : undefined
  if (cut && repeat) {
    const step = repeat.isZero() ? cut : cut.div(repeat).ceil().times(repeat)
    if (step.gt(cut)) spacing = step
    // Only the gaps between strips need pattern alignment.
    if (rollLength)
      perRoll = rollLength.lt(cut)
        ? new D(0)
        : rollLength.minus(cut).div(step).floor().plus(1)
  }
  const rolls =
    strips && perRoll?.gt(0) ? strips.div(perRoll).ceil() : undefined
  return {
    errors,
    short: perRoll?.isZero(),
    rolls: show(rolls),
    strips: show(strips),
    cut: show(cut),
    spacing: show(spacing),
    perRoll: show(perRoll),
  }
}
