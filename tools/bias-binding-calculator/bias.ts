import { parseDecimalText } from "@workspace/localized-number"

export const fields = {
  square: ["target", "strip", "seam", "loss"],
  yield: ["strip", "width", "length", "seam", "loss"],
} as const
export type Mode = keyof typeof fields
type Field = (typeof fields)[Mode][number]
export type Values = Record<Field, string>

export function example(unit: string, lang: string) {
  const fmt = new Intl.NumberFormat(lang).format
  return unit === "cm"
    ? {
        target: "180",
        width: "30",
        length: "40",
        strip: "4",
        seam: fmt(0.6),
        loss: "10",
      }
    : {
        target: "100",
        width: "18",
        length: "24",
        strip: "2",
        seam: fmt(0.25),
        loss: "10",
      }
}

export function estimate(mode: Mode, input: Values, lang: string) {
  const values = {} as Record<Field, number>
  for (const field of fields[mode]) {
    const text = input[field].trim()
    if (!text) return { message: "empty" } as const
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    const n =
      parsed.kind === "valid" && /^\d{1,4}(?:\.\d{0,3})?$/.test(parsed.value)
        ? Number(parsed.value)
        : -1
    if (
      n < 0 ||
      n > (field === "loss" ? 99 : 9999) ||
      (!n && field !== "seam" && field !== "loss")
    ) {
      const message =
        field === "loss"
          ? "percent"
          : field === "seam"
            ? "allowance"
            : "invalid"
      return { message, field } as const
    }
    values[field] = n
  }
  const { strip, seam, loss } = values
  const keep = (100 - loss) / 100
  // Offsetting the tube seam by one strip requires two full diagonal bands.
  const minWidth = 2 * strip * Math.SQRT2
  if (mode === "square") {
    const inside = Math.sqrt((values.target * strip) / keep)
    if (values.target < 2 * strip * keep - 1e-10)
      return { message: "small" } as const
    const minimum = Math.max(inside, minWidth) + 2 * seam
    // Avoid adding a whole unit due to floating-point noise at exact squares.
    const side = Math.ceil(minimum - 1e-10)
    return { side, minimum, tape: ((side - 2 * seam) ** 2 / strip) * keep }
  }
  const width = values.width - 2 * seam
  const length = values.length - 2 * seam
  if (Math.min(width, length) < minWidth) return { message: "narrow" } as const
  const raw = (width * length) / strip
  return { width, length, raw, tape: raw * keep }
}
