import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

// Keep both products and cutoff comparisons exact, including mixed decimal scales.
const D = Decimal.clone({ precision: 96 })
export const example = "P-01;30;20\nP-02;10;20\nP-03;15;10\nP-04;10;5"

function amount(text: string, lang: string) {
  const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (raw.length > 20 || /e/i.test(raw)) return
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || parsed.value.replace(/\D/g, "").length > 15)
    return
  const value = new D(parsed.value)
  return value.gte(0) ? value : undefined
}

export type Item = { sku: string; safe: string; value: Decimal }
export function inventory(text: string, header: boolean, lang: string) {
  if (!text.trim()) return null
  if (new TextEncoder().encode(text).length > 256 * 1024)
    return { error: "large" } as const
  let data
  try {
    data = parseCsv(text, "", "utf-8", text.includes("\t") ? "\t" : ";")
  } catch {
    return { error: "invalid" } as const
  }
  const records = [...data.rows.entries()].filter(
    ([i]) => !data.blankRows?.has(i)
  )
  const width = records[0]?.[1].length
  if ((width !== 2 && width !== 3) || data.format.directive)
    return { error: "invalid" } as const
  const first = header ? 1 : 0
  if (records.length === first) return { error: "missing" } as const
  if (records.length - first > 5000) return { error: "large" } as const
  const seen = new Set<string>()
  const exported = new Set<string>()
  const items: Item[] = []
  const one = new D(1)
  let total = new D(0)
  for (let i = first; i < records.length; i++) {
    const [index, fields] = records[i]!
    if (fields.length !== width) return { error: "invalid" } as const
    const sku = fields[0]!.trim()
    const quantity = amount(fields[1]!, lang)
    const cost = width === 3 ? amount(fields[2]!, lang) : one
    if (!sku || /[\r\n\t]/.test(sku) || !quantity || !cost)
      return { error: "row", row: index + 1 } as const
    if (seen.has(sku)) return { error: "duplicate", row: index + 1 } as const
    seen.add(sku)
    // oxlint-disable-next-line no-control-regex -- Spreadsheets may ignore leading control characters.
    const safe = /^[\p{Z}\p{Cf}\x00-\x1F]*[=+@\-＝＋＠－]/u.test(sku)
      ? "'" + sku
      : sku
    if (exported.has(safe)) return { error: "conflict" } as const
    exported.add(safe)
    const value = quantity.times(cost)
    total = total.plus(value)
    items.push({ sku, safe, value })
  }
  if (total.isZero()) return { error: "zero" } as const
  items.sort((x, y) => y.value.cmp(x.value))
  return { items, total }
}

export type Limits = { low: Decimal; high: Decimal }

export function targets(a: string, b: string, lang: string) {
  const low = amount(a, lang)
  const high = amount(b, lang)
  if (low && high && low.gt(0) && low.lt(high) && high.lt(100))
    return { low, high }
  return undefined
}

export function classify(items: Item[], total: Decimal, limits: Limits) {
  const low = total.mul(limits.low)
  const high = total.mul(limits.high)
  const groups = ["A", "B", "C"].map((grade) => ({
    grade,
    count: 0,
    value: new D(0),
  }))
  let running = new D(0)
  let group = groups[0]!
  const ranked = items.map(({ sku, safe, value }, i) => {
    // Decide once per tied group using the share before its first item.
    if (i && !value.eq(items[i - 1]!.value)) {
      const before = running.mul(100)
      group = groups[before.lt(low) ? 0 : before.lt(high) ? 1 : 2]!
    }
    group.count++
    group.value = group.value.plus(value)
    running = running.plus(value)
    return { sku, safe, value, grade: group.grade, running }
  })
  return { ranked, groups }
}
