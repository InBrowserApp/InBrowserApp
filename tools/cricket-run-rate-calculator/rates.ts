import { parseNumber } from "@workspace/localized-number"

export const example = { runs: "96", overs: "12.3", limit: "20", target: "161" }
export type Field = keyof typeof example
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<
      Field,
      "oversError" | "scoreError" | "limitError" | "targetError" | "past"
    >
  > = {}
  function integer(text: string) {
    if (!/^\p{Nd}{1,5}$/u.test(text)) return
    const parsed = parseNumber(
      text.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
      lang
    )
    return parsed.kind === "valid" ? parsed.value : undefined
  }
  function read(key: "runs" | "limit" | "target") {
    const text = input[key].trim()
    if (!text) return
    const value = integer(text)
    if (
      value !== undefined &&
      (key === "runs" || value > 0) &&
      (key !== "limit" || value <= 999)
    )
      return value
    errors[key] =
      key === "runs"
        ? "scoreError"
        : key === "limit"
          ? "limitError"
          : "targetError"
    return undefined
  }
  const runs = read("runs"),
    limit = read("limit"),
    target = read("target")
  const notation = input.overs.trim()
  if (!notation) return { errors }
  // The suffix is a count of valid balls, never a decimal fraction.
  const parts = /^(\p{Nd}{1,3})(?:[.,٫．，](\p{Nd}))?$/u.exec(notation)
  const whole = parts ? integer(parts[1]!) : undefined
  const extra = parts?.[2] ? integer(parts[2]) : 0
  if (whole === undefined || extra === undefined || extra > 5) {
    errors.overs = "oversError"
    return { errors }
  }
  const bowled = whole * 6 + extra
  if (limit === undefined) return { errors }
  const left = limit * 6 - bowled
  if (left < 0) errors.overs = "past"
  if (left < 0 || runs === undefined || errors.target) return { errors }
  const needed = target === undefined ? undefined : Math.max(0, target - runs)
  return {
    errors,
    result: {
      runs,
      limit,
      target,
      bowled,
      left,
      needed,
      current: bowled ? (runs * 6) / bowled : undefined,
      required: needed && left ? (needed * 6) / left : undefined,
      projection:
        target === undefined && bowled && left
          ? Math.round((runs * limit * 6) / bowled)
          : undefined,
      status: needed === 0 ? "reached" : left === 0 ? "finished" : undefined,
    } as const,
  }
}
