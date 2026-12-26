import { parseDecimalText } from "@workspace/localized-number"
export const metric = {
  length: "4",
  width: "3",
  diameter: "10",
  cover: "50",
  spacing: "200",
}
export const imperial = {
  length: "20",
  width: "12",
  diameter: "1",
  cover: "2",
  spacing: "12",
}
export type Field = keyof typeof metric
export const fields = Object.keys(metric) as Field[]
export const blank = {
  length: "",
  width: "",
  diameter: "",
  cover: "",
  spacing: "",
}
export type System = "metric" | "imperial"

export function calculate(input: typeof metric, system: System, lang: string) {
  const errors = new Set<Field>()
  function parse(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^\d{1,6}(?:\.\d{0,3})?$/.test(parsed.value) &&
      Number(parsed.value) > 0
    )
      return Math.round(Number(parsed.value) * 1000)
    errors.add(key)
    return undefined
  }
  const length = parse("length"),
    width = parse("width"),
    diameter = parse("diameter"),
    cover = parse("cover"),
    spacing = parse("spacing")
  if (!length || !width || !diameter || !cover || !spacing)
    return { errors, message: "empty" as const }
  // Keep all dimensions in thousandths of mm or inch until formatting.
  const factor = system === "metric" ? 1000 : 12
  const x = length * factor,
    y = width * factor
  const inset = cover + diameter / 2
  const run = (side: number, perpendicular: number) => {
    const span = perpendicular - 2 * inset
    const spaces = Math.ceil(span / spacing)
    return { span, spaces, bars: spaces + 1, cut: side - 2 * cover }
  }
  const along = run(x, y),
    across = run(y, x)
  if ([along, across].some((r) => r.span <= 0 || r.span <= r.spaces * diameter))
    return { errors, message: "fit" as const }
  if (along.bars > 1000 || across.bars > 1000)
    return { errors, message: "limit" as const }
  const count = along.bars + across.bars
  const total = along.cut * along.bars + across.cut * across.bars
  return {
    errors,
    result: { along, across, x, y, cover, diameter, inset, count, total },
  }
}
