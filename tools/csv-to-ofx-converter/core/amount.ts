import type { Cell, Decimal } from "./data"

const scale = 100_000_000n
const abs = (amount: bigint) => (amount < 0n ? -amount : amount)

function amountParts(cell: Cell) {
  const value = String(cell ?? "")
    .trim()
    .normalize("NFKC")
    .replace(/[−–]/g, "-")
    // Keep symbols inside the digits invalid. Removing one could turn 12$50 into 1250.
    .replace(/^([(+\s-]*)\p{Sc}/u, "$1")
    .replace(/\p{Sc}([\s)+-]*(?:CR|DR)?)$/iu, "$1")
    .trim()
  const match =
    /^(?<open>\()?(?<prefix>[+-])?\s*(?<number>[.,]?\d(?:[\d.,'’\s]*[\d.,'’])?)\s*(?:(?<suffix>[+-]|CR|DR)\s*)?(?<close>\))?$/i.exec(
      value
    )?.groups
  if (
    !match ||
    Boolean(match.open) !== Boolean(match.close) ||
    Number(Boolean(match.open)) +
      Number(Boolean(match.prefix)) +
      Number(Boolean(match.suffix)) >
      1
  )
    return null

  return {
    number: match.number!.trim(),
    negative: Boolean(
      match.open ||
      match.prefix === "-" ||
      /^(?:-|DR)$/i.test(match.suffix ?? "")
    ),
  }
}

function detectSeparator(value: string): "." | "," | "" {
  const dot = value.lastIndexOf(".")
  const comma = value.lastIndexOf(",")
  if (dot < 0 && comma < 0) return ""
  const last = Math.max(dot, comma)
  const mark = dot > comma ? "." : ","
  if (dot >= 0 && comma >= 0) return mark
  if (value.indexOf(mark) !== last) return ""
  return last === 0 || value.slice(0, last) === "0" || value.length - last !== 4
    ? mark
    : ""
}

export function inferDecimal(cells: Iterable<Cell>): "." | "," | "" {
  let detected: "." | "," | "" = ""
  for (const cell of cells) {
    if (typeof cell !== "string") continue
    const parts = amountParts(cell)
    if (!parts) continue
    const mark = detectSeparator(parts.number)
    if (!mark) continue
    if (detected && detected !== mark) return ""
    detected = mark
  }
  return detected
}

export function parseAmount(
  cell: Cell,
  decimal: Decimal,
  hint: "." | "," | "" = ""
): bigint | null {
  const parts = amountParts(cell)
  if (!parts) return null
  const { number, negative } = parts
  const separator =
    typeof cell === "number" || decimal === "dot"
      ? "."
      : decimal === "comma"
        ? ","
        : detectSeparator(number) ||
          (hint && number.indexOf(hint) === number.lastIndexOf(hint)
            ? hint
            : "")
  const [whole = "", fraction = "", ...rest] = separator
    ? number.split(separator)
    : [number]
  if (
    rest.length ||
    !/^\d{0,8}$/.test(fraction) ||
    (number.includes(separator || "\0") && fraction === "")
  )
    return null
  // Validate grouping before removing punctuation so malformed amounts cannot change magnitude.
  const grouped = /^[1-9]\d{0,2}([.,'’ \u00a0\u202f])\d{3}(?:\1\d{3})*$/
  if (!/^\d*$/.test(whole) && !grouped.test(whole)) return null
  const digits = whole.replace(/\D/g, "").replace(/^0+/, "") || "0"
  if (digits.length + Math.max(2, fraction.length) + 1 + Number(negative) > 32)
    return null
  const unsigned = BigInt(digits) * scale + BigInt(fraction.padEnd(8, "0"))
  return negative ? -unsigned : unsigned
}

export function amountString(amount: bigint) {
  const magnitude = abs(amount)
  const fraction = String(magnitude % scale)
    .padStart(8, "0")
    .replace(/0+$/, "")
    .padEnd(2, "0")
  return [amount < 0n ? "-" : "", magnitude / scale, ".", fraction].join("")
}

export function formatAmount(amount: bigint, lang: string, sign = false) {
  const [whole, fraction] = amountString(abs(amount)).split(".")
  const parts = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 0,
  }).format(BigInt(whole!))
  const decimal = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  const digits = new Intl.NumberFormat(lang, { useGrouping: false })
  return (
    (amount < 0n ? "−" : sign && amount > 0n ? "+" : "") +
    parts +
    decimal +
    fraction!.replace(/\d/g, (digit) => digits.format(Number(digit)))
  )
}

export { abs }
