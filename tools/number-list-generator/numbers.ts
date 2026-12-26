import { parseDecimalText } from "@workspace/localized-number"

const separators = { line: "\n", comma: ", ", space: " ", tab: "\t" }
export type Separator = keyof typeof separators
export const separatorKeys = Object.keys(separators) as Separator[]
export type Inputs = Record<
  "start" | "end" | "step" | "prefix" | "suffix",
  string
>
export const previewLimit = 100
const outputLimit = 4_000_000

export function generate(inputs: Inputs, separator: Separator, lang: string) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  let width = 0
  const errors: Partial<
    Record<"start" | "end" | "step", "integer" | "positive">
  > = {}
  function read(key: "start" | "end" | "step") {
    const parsed = parseDecimalText(inputs[key], locale, {
      allowGrouping: false,
    })
    if (parsed.kind === "empty") return
    if (parsed.kind === "valid" && /^[+-]?\d{1,15}$/.test(parsed.value)) {
      const value = Number(parsed.value)
      if (key !== "step") {
        const digits = parsed.value.replace(/^[+-]/, "")
        if (digits.startsWith("0")) width = Math.max(width, digits.length)
        return value
      }
      if (value > 0) return value
    }
    errors[key] = key === "step" ? "positive" : "integer"
    return undefined
  }
  const start = read("start")
  const end = read("end")
  const step = read("step")
  if (start === undefined || end === undefined || step === undefined)
    return { errors }
  const count = Math.floor(Math.abs(end - start) / step) + 1
  if (count > 100_000) return { errors, error: "large" as const }

  const delta = end < start ? -step : step
  const joiner = separators[separator]
  const { prefix, suffix } = inputs
  const numberAt = (i: number) => {
    const value = start + i * delta
    return (value < 0 ? "-" : "") + String(Math.abs(value)).padStart(width, "0")
  }
  let length =
    count * (prefix.length + suffix.length) + (count - 1) * joiner.length
  // With fixed padding the widest signed number is at one of the endpoints.
  const widest = Math.max(numberAt(0).length, numberAt(count - 1).length)
  if (length + widest * count > outputLimit) {
    for (let i = 0; i < count; i++) {
      length += numberAt(i).length
      if (length > outputLimit) return { errors, error: "long" as const }
    }
  }
  const render = (size: number) =>
    Array.from({ length: size }, (_, i) => prefix + numberAt(i) + suffix).join(
      joiner
    )
  const preview = render(Math.min(count, previewLimit))
  return {
    errors,
    result: {
      count,
      preview,
      text: () => (count <= previewLimit ? preview : render(count)),
    },
  }
}
