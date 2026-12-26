import { parseDecimalText } from "@workspace/localized-number"

export const rules = ["halfUp", "halfEven", "ceil", "floor", "trunc"] as const
type Rule = (typeof rules)[number]
type Decimal = { value: bigint; places: number }

function decimal(text: string, lang: string): Decimal | null {
  if (text.length > 100 || /e/i.test(text)) return null
  const parsed = parseDecimalText(
    text
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      .replaceAll("−", "-"),
    lang,
    {
      allowGrouping: false,
    }
  )
  if (parsed.kind !== "valid") return null
  return {
    value: BigInt(parsed.value.replace(".", "")),
    places: parsed.value.split(".")[1]?.length ?? 0,
  }
}

export function point(lang: string) {
  return new Intl.NumberFormat(lang)
    .formatToParts(1.5)
    .find((p) => p.type === "decimal")!.value
}

function rounded(
  number: Decimal,
  step: Decimal,
  rule: Rule,
  separator: string
) {
  // Divide the original value by the step as a ratio of integers.
  const n = number.value * 10n ** BigInt(step.places)
  const d = step.value * 10n ** BigInt(number.places)
  const q = n / d
  const remainder = n % d
  const twice = 2n * (remainder < 0n ? -remainder : remainder)
  const advance =
    (rule === "ceil" && remainder > 0n) ||
    (rule === "floor" && remainder < 0n) ||
    ((rule === "halfUp" || rule === "halfEven") &&
      (twice > d || (twice === d && (rule === "halfUp" || q % 2n !== 0n))))
  const result = (advance ? q + (n < 0n ? -1n : 1n) : q) * step.value
  if (!step.places) return result.toString()
  const digits = (result < 0n ? -result : result)
    .toString()
    .padStart(step.places + 1, "0")
  return (
    (result < 0n ? "-" : "") +
    digits.slice(0, -step.places) +
    separator +
    digits.slice(-step.places)
  )
}

export function roundColumn(
  input: string,
  target: number | string,
  rule: Rule,
  lang: string
) {
  if (input.length > 200000) return { error: "limit" } as const
  const lines = input.split(/\r\n?|\n/)
  const count = lines.at(-1) === "" ? lines.length - 1 : lines.length
  if (count > 10000) return { error: "limit" } as const
  const step =
    typeof target === "number"
      ? { value: 1n, places: target }
      : decimal(target.trim(), lang)
  if (!step || step.value <= 0n || step.places > 20)
    return { error: "badStep" } as const
  if (!input.trim()) return { output: "" }
  const separator = point(lang)
  const results: string[] = []
  for (const [index, line] of lines.entries()) {
    // A tab can mark an empty neighboring cell in a pasted spreadsheet.
    if (line.includes("\t"))
      return { error: "invalid", line: index + 1 } as const
    const text = line.trim()
    if (!text) {
      results.push("")
      continue
    }
    const number = decimal(text, lang)
    if (!number) return { error: "invalid", line: index + 1 } as const
    results.push(rounded(number, step, rule, separator))
  }
  return { output: results.join("\n") }
}
