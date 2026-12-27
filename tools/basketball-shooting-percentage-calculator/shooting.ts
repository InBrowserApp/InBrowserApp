import { parseDecimalText } from "@workspace/localized-number"

export const shots = ["fg", "three", "ft"] as const
export const columns = ["made", "attempted"] as const
type Shot = (typeof shots)[number]
type Column = (typeof columns)[number]
export type Field = `${Shot}-${Column}`
export type Input = Partial<Record<Field, string>>
export const example: Input = {
  "fg-made": "8",
  "fg-attempted": "17",
  "three-made": "3",
  "three-attempted": "7",
  "ft-made": "5",
  "ft-attempted": "6",
}

export function calculate(input: Input, lang: string) {
  const counts = {
    fg: { made: 0, attempted: 0 },
    three: { made: 0, attempted: 0 },
    ft: { made: 0, attempted: 0 },
  }
  let started = false
  for (const shot of shots) {
    const row = counts[shot]
    let missing: Field | undefined
    let filled = false
    for (const key of columns) {
      const field: Field = `${shot}-${key}`
      const text = input[field]?.trim()
      if (!text) {
        missing = field
        continue
      }
      const parsed = parseDecimalText(
        text.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
        lang
      )
      if (!/^\p{Nd}{1,7}$/u.test(text) || parsed.kind !== "valid")
        return { error: "invalid", invalid: [field] } as const
      row[key] = Number(parsed.value)
      filled = true
    }
    if (!filled) continue
    if (missing) return { error: "partial", invalid: [missing] } as const
    if (row.made > row.attempted)
      return {
        error: "excess",
        invalid: [`${shot}-made`, `${shot}-attempted`],
      } as const
    started = true
  }
  if (!started) return { error: "empty", invalid: [] } as const
  const { fg, three, ft } = counts
  const two = {
    made: fg.made - three.made,
    attempted: fg.attempted - three.attempted,
  }
  const related = [
    "fg-made",
    "fg-attempted",
    "three-made",
    "three-attempted",
  ] as const
  if (two.made < 0 || two.attempted < 0)
    return { error: "subset", invalid: related } as const
  if (two.made > two.attempted)
    return { error: "misses", invalid: related } as const
  const points = 2 * two.made + 3 * three.made + ft.made
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  }).format
  function rate(n: number, d: number) {
    return d ? percent(n / d) : "—"
  }
  function line({ made, attempted }: typeof fg) {
    return { made, attempted, percent: rate(made, attempted) }
  }
  // Scale both terms by 25 to represent the 0.44 free throw factor exactly.
  return {
    result: {
      points,
      effective: rate(2 * fg.made + three.made, 2 * fg.attempted),
      trueShooting: rate(25 * points, 50 * fg.attempted + 22 * ft.attempted),
      fg: line(fg),
      two: line(two),
      three: line(three),
      ft: line(ft),
    },
  }
}
