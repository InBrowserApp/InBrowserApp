import { parseDecimalText } from "@workspace/localized-number"

export type Run = { id: number; length: string }
export type Plan = { runs: Run[]; max: string; closed: boolean }

export function layout(plan: Plan, lang: string) {
  const invalid = new Set<string>()
  // Integer thousandths keep the ceiling exact at post boundaries.
  function read(key: string, raw: string) {
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed.kind === "empty") return 0
    if (
      parsed.kind === "valid" &&
      /^\+?\d*(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      const n = Math.round(Number(parsed.value) * 1000)
      if (n > 0 && n <= 1_000_000_000) return n
    }
    invalid.add(key)
    return 0
  }
  const max = read("max", plan.max)
  const lengths = plan.runs.map((run) => read(String(run.id), run.length))
  if (!max || lengths.includes(0)) return { invalid }
  const total = lengths.reduce((a, b) => a + b, 0)
  if (plan.closed && lengths.some((length) => length * 2 >= total))
    return { invalid, loopError: true }
  let spans = 0
  const runs = lengths.map((length) => {
    const count = Math.ceil(length / max)
    spans += count
    // Measure each mark from zero, rounding only at the end.
    const mark = (i: number) => Math.round((length * 10 * i) / count) / 10000
    return {
      length: length / 1000,
      spans: count,
      spacing: mark(1),
      marks:
        count <= 100
          ? Array.from({ length: count + 1 }, (_, i) => mark(i))
          : undefined,
    }
  })
  return {
    invalid,
    result: {
      total: total / 1000,
      posts: spans + (plan.closed ? 0 : 1),
      spans,
      runs,
    },
  }
}
