import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["ip", "er", "h", "bb", "k"] as const
export type Field = (typeof fields)[number]
export const blank = { ip: "", er: "", h: "", bb: "", k: "" }
export const example = { ip: "5.2", er: "2", h: "4", bb: "2", k: "7" }
export const rates = ["era", "whip", "k9", "bb9", "h9", "ratio"] as const
export const codes = {
  ip: "IP",
  er: "ER",
  h: "H",
  bb: "BB",
  k: "K",
  era: "ERA",
  whip: "WHIP",
  k9: "K/9",
  bb9: "BB/9",
  h9: "H/9",
  ratio: "K/BB",
}

function integer(text: string, lang: string) {
  if (!/^\p{Nd}{1,7}$/u.test(text)) return
  const parsed = parseDecimalText(text, lang)
  return parsed.kind === "valid" ? BigInt(parsed.value) : undefined
}

// The digit after the separator counts outs, not tenths of an inning.
function innings(text: string, lang: string) {
  const [full, partial, ...extra] = text.split(/[.,٫]/)
  if (extra.length || (partial !== undefined && partial.length !== 1)) return
  const whole = integer(full || "0", lang)
  const last = integer(partial ?? "0", lang)
  if (whole === undefined || last === undefined || last > 2n) return
  return whole * 3n + last
}

function rate(
  count: bigint | undefined,
  divisor: bigint | undefined,
  multiplier: bigint,
  places = 2
) {
  if (count === undefined || !divisor) return "—"
  const scaled = count * multiplier * 10n ** BigInt(places)
  const digits = String((scaled + divisor / 2n) / divisor).padStart(
    places + 1,
    "0"
  )
  return digits.slice(0, -places) + "." + digits.slice(-places)
}

export function calculate(input: typeof blank, basis: number, lang: string) {
  const invalid: Field[] = []
  function read(k: Field) {
    const text = input[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const value = k === "ip" ? innings(text, lang) : integer(text, lang)
    if (value === undefined) invalid.push(k)
    return value
  }
  const outs = read("ip"),
    er = read("er"),
    h = read("h"),
    bb = read("bb"),
    k = read("k")
  if (invalid.length)
    return {
      invalid,
      error: invalid.includes("ip") ? "badIP" : "badCount",
    } as const
  if (outs === undefined) return { invalid, error: "missing" } as const
  if (outs === 0n) return { invalid: ["ip"], error: "noOuts" } as const
  const runners = bb === undefined || h === undefined ? undefined : bb + h
  return {
    invalid,
    outs: String(outs),
    zeroWalks: bb === 0n && k !== undefined,
    result: {
      era: rate(er, outs, 3n * BigInt(basis)),
      whip: rate(runners, outs, 3n, 3),
      k9: rate(k, outs, 27n),
      bb9: rate(bb, outs, 27n),
      h9: rate(h, outs, 27n),
      ratio: rate(k, bb, 1n),
    },
  }
}
