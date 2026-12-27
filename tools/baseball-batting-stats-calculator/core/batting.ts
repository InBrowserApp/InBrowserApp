import { parseDecimalText } from "@workspace/localized-number"
export const fields = [
  "ab",
  "h",
  "doubles",
  "triples",
  "hr",
  "bb",
  "hbp",
  "sf",
] as const
export type Field = (typeof fields)[number]
export type Counts = Record<Field, string>
export const blank: Counts = {
  ab: "",
  h: "",
  doubles: "",
  triples: "",
  hr: "",
  bb: "",
  hbp: "",
  sf: "",
}
export const example: Counts = {
  ab: "100",
  h: "30",
  doubles: "6",
  triples: "2",
  hr: "3",
  bb: "10",
  hbp: "2",
  sf: "1",
}

// Standard baseball notation omits a leading zero. Round only once, even for OPS.
function rate(n: bigint, d: bigint) {
  if (!d) return "—"
  const thousandths = (1000n * n + d / 2n) / d
  return (
    (thousandths >= 1000n ? String(thousandths / 1000n) : "") +
    "." +
    String(thousandths % 1000n).padStart(3, "0")
  )
}
export function calculate(input: Counts, lang: string) {
  const invalid: Field[] = []
  function count(key: Field) {
    const text = input[key]
      .trim()
      .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    if (!text) return 0n
    if (text.length <= 18 && /^\p{Nd}+$/u.test(text)) {
      const parsed = parseDecimalText(text, lang)
      if (parsed.kind === "valid" && Number(parsed.value) < 1e7)
        return BigInt(parsed.value)
    }
    invalid.push(key)
    return 0n
  }
  const ab = count("ab"),
    h = count("h"),
    doubles = count("doubles"),
    triples = count("triples"),
    hr = count("hr"),
    bb = count("bb"),
    hbp = count("hbp"),
    sf = count("sf")
  if (invalid.length) return { error: "invalid", invalid } as const
  if (!input.ab.trim() || !input.h.trim())
    return { error: "missing", invalid } as const
  if (h > ab) return { error: "hitsError", invalid: ["h"] } as const
  const singles = h - doubles - triples - hr
  if (singles < 0n)
    return {
      error: "extraError",
      invalid: ["doubles", "triples", "hr"],
    } as const
  const tb = h + doubles + 2n * triples + 3n * hr
  const onBase = h + bb + hbp
  const chances = ab + bb + hbp + sf
  return {
    invalid,
    result: {
      avg: rate(h, ab),
      obp: rate(onBase, chances),
      slg: rate(tb, ab),
      ops: rate(onBase * ab + tb * chances, chances * ab),
      singles: singles.toLocaleString(lang),
      tb: tb.toLocaleString(lang),
    },
  } as const
}
