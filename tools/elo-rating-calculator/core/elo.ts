import { parseDecimalText } from "@workspace/localized-number"

export const players = ["a", "b"] as const
export const fields = ["rating", "k"] as const
export const outcomes = ["win", "draw", "loss"] as const
export const example = {
  a: { rating: "1600", k: "20" },
  b: { rating: "1400", k: "20" },
}
type Player = (typeof players)[number]
type Field = (typeof fields)[number]

export function calculate(input: typeof example, lang: string) {
  const errors: Record<Player, Partial<Record<Field, boolean>>> = {
    a: {},
    b: {},
  }
  function read(player: Player, field: Field) {
    const raw = input[player][field]
      .trim()
      .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(raw, lang)
    const n =
      parsed.kind === "valid" && /^\d+$/.test(parsed.value)
        ? Number(parsed.value)
        : NaN
    if (field === "rating" ? n >= 0 && n <= 5000 : n >= 1 && n <= 100) return n
    errors[player][field] = true
    return
  }
  const a = read("a", "rating"),
    b = read("b", "rating"),
    ka = read("a", "k"),
    kb = read("b", "k")
  if (a === undefined || b === undefined || !ka || !kb) return { errors }
  const expected = 1 / (1 + 10 ** ((b - a) / 400))
  const rating = new Intl.NumberFormat(lang, {
    useGrouping: false,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const signed = new Intl.NumberFormat(lang, {
    useGrouping: false,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: "exceptZero",
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  function update(start: number, delta: number) {
    const change = Math.round(delta * 100) / 100
    return {
      rating: rating.format(start + change),
      change: signed.format(change),
    }
  }
  const row = (score: number) => {
    const difference = score - expected
    return { a: update(a, ka * difference), b: update(b, -kb * difference) }
  }
  return {
    errors,
    result: {
      expected: {
        a: percent.format(expected),
        b: percent.format(1 - expected),
      },
      fraction: expected,
      win: row(1),
      draw: row(0.5),
      loss: row(0),
    },
  }
}
