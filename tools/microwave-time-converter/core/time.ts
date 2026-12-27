import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<"minutes" | "seconds" | "package" | "oven", string>

export function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
}
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, "watts" | "invalid">> = {}
  function read(key: keyof Inputs) {
    const text = input[key].trim()
    if (!text) return 0
    const parsed = parseDecimalText(
      text.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    const watts = key === "package" || key === "oven"
    const n =
      parsed.kind === "valid" && /^\d+$/.test(parsed.value)
        ? Number(parsed.value)
        : NaN
    if (!(n <= 9999 && n >= (watts ? 1 : 0)))
      errors[key] = watts ? "watts" : "invalid"
    return n
  }
  const total = read("minutes") * 60 + read("seconds")
  const from = read("package")
  const to = read("oven")
  const zero = total === 0 && !!(input.minutes.trim() || input.seconds.trim())
  if (Object.keys(errors).length || !total || !from || !to)
    return { errors, zero }
  function timeAt(watts: number) {
    return clock(Math.max(1, Math.round((total * from) / watts)))
  }
  const chart = [500, 600, 700, 800, 900, 1000, 1100, 1200, 1300]
    .filter((w) => w !== to)
    .slice(0, 8)
    .map((watts) => ({ watts, time: timeAt(watts) }))
  return {
    errors,
    zero,
    result: { from, to, original: clock(total), time: timeAt(to), chart },
  }
}
