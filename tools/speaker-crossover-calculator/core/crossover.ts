import { parseNumber } from "@workspace/localized-number"
export const example = { frequency: "2500", woofer: "8", tweeter: "6" }
export const filters = ["first", "bw", "lr"] as const
export type Filter = (typeof filters)[number]
export type Field = keyof typeof example
export function calculate(input: typeof example, filter: Filter, lang: string) {
  const errors: Partial<Record<Field, "badFrequency" | "badLoad">> = {}
  const group = new Intl.NumberFormat(lang)
    .formatToParts(40000)
    .find((part) => part.type === "group")!.value
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseNumber(raw.replace(/[ \u00a0\u202f]/g, group), lang)
    const hz = key === "frequency"
    if (
      parsed.kind !== "valid" ||
      parsed.value < (hz ? 10 : 1) ||
      parsed.value > (hz ? 40000 : 100)
    ) {
      errors[key] = hz ? "badFrequency" : "badLoad"
      return
    }
    return parsed.value
  }
  const frequency = read("frequency"),
    woofer = read("woofer"),
    tweeter = read("tweeter")
  if (!frequency || !woofer || !tweeter) return { errors }
  const omega = 2 * Math.PI * frequency
  // First order retains only the series element in each branch.
  const factor = { first: 1, bw: Math.SQRT1_2, lr: 0.5 }[filter]
  const inductance = (r: number) => (1000 * r) / (omega * factor)
  const capacitance = (r: number) => (1e6 * factor) / (omega * r)
  return {
    errors,
    result: {
      seriesL: inductance(woofer),
      seriesC: capacitance(tweeter),
      shuntL: filter === "first" ? undefined : inductance(tweeter),
      shuntC: filter === "first" ? undefined : capacitance(woofer),
    },
  }
}
