import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["total", "attended", "target", "remaining"] as const
type Field = (typeof fields)[number]

export function calculate(input: Record<Field, string>, lang: string) {
  const errors = new Set<Field>()
  function read(field: Field, max = 1_000_000) {
    const raw = input[field]
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!raw) return null
    const isRate = field === "target"
    const parsed = parseDecimalText(
      isRate ? raw.replace(/^[%٪]|[%٪]$/, "") : raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      (isRate ? /^\+?\d*(?:\.\d{0,2})?$/ : /^\+?\d+$/).test(parsed.value)
    ) {
      const n = Number(parsed.value)
      if (n <= max && (n > 0 || field === "attended" || field === "remaining"))
        return n
    }
    errors.add(field)
    return null
  }
  const total = read("total")
  const attended = read("attended", total ?? undefined)
  const target = read("target", 100)
  const remaining = read("remaining")
  if (!total || attended === null || !target || errors.size) return { errors }

  // Compare counts in hundredths of a percent. Each attendance closes the
  // gap by (100% - target), while each absence consumes target of the surplus.
  const scale = 10000
  const rate = Math.round(target * 100)
  const gap = total * rate - attended * scale
  const next =
    gap <= 0
      ? {
          label: "allowed" as const,
          count: Math.min(
            Math.floor(Math.abs(gap) / rate),
            remaining ?? Infinity
          ),
        }
      : rate === scale
        ? null
        : { label: "needed" as const, count: Math.ceil(gap / (scale - rate)) }
  const end =
    remaining === null
      ? null
      : {
          minimum: Math.max(
            0,
            Math.ceil(((total + remaining) * rate) / scale) - attended
          ),
          remaining,
          best: (attended + remaining) / (total + remaining),
        }
  return {
    errors,
    result: { current: attended / total, target: rate / scale, next, end },
  }
}
