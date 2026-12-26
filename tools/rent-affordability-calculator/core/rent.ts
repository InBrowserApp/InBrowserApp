import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const blank = {
  gross: "",
  share: "30",
  extras: "",
  net: "",
  other: "",
  listing: "",
  period: "monthly",
}
export const example = {
  gross: "60000",
  share: "30",
  extras: "200",
  net: "3800",
  other: "2400",
  listing: "1250",
  period: "annual",
}
export type Field = Exclude<keyof typeof blank, "period">
type Issue = "invalid" | "rateError" | "needNet"
type Row =
  | "net"
  | "other"
  | "grossCap"
  | "netCap"
  | "budget"
  | "extras"
  | "gap"
  | "total"
  | "over"
  | "under"
  | "exact"

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(field: Field) {
    const raw = input[field]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    // Validate the typed precision before Decimal discards trailing zeros.
    const n =
      parsed?.kind === "valid" && !/\.\d{3}/.test(parsed.value)
        ? new Decimal(parsed.value)
        : null
    if (
      !n ||
      (field === "share" ? n.lte(0) || n.gt(100) : n.lt(0) || n.gt(1e12))
    ) {
      errors[field] = field === "share" ? "rateError" : "invalid"
      return
    }
    return n.abs() // Normalize signed zero after rejecting negative amounts.
  }
  const gross = read("gross")
  const share = gross && read("share")
  if (gross && !share) errors.share = "rateError"
  const extras = read("extras") ?? new Decimal(0)
  const net = read("net"),
    other = read("other"),
    listing = read("listing")
  if (!input.net.trim() && other?.gt(0)) errors.net = "needNet"
  if (Object.keys(errors).length) return { errors, result: null }
  // Round down only once so the displayed limit never exceeds the chosen share.
  const grossCap =
    gross &&
    share &&
    gross
      .times(share)
      .div(input.period === "annual" ? 1200 : 100)
      .toDecimalPlaces(2, Decimal.ROUND_DOWN)
  const netCap = net?.minus(other ?? 0)
  const budget =
    netCap && grossCap ? Decimal.min(grossCap, netCap) : (grossCap ?? netCap)
  if (!budget) return { errors, result: null }
  const room = budget.minus(extras)
  const fmt = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (amount: Decimal) => fmt.format(amount.toNumber())
  const rows: { key: Row; value: string }[] = []
  function add(key: Row, n: Decimal) {
    rows.push({ key, value: money(n) })
  }
  if (grossCap) add("grossCap", grossCap)
  if (net && !grossCap) {
    add("net", net)
    add("other", other ?? new Decimal(0))
  }
  if (netCap) add("netCap", netCap)
  if (grossCap && netCap) add("budget", budget)
  add("extras", extras)
  if (room.lt(0)) add("gap", room.neg())
  if (listing) {
    add("total", listing.plus(extras))
    const diff = room.minus(listing)
    add(diff.lt(0) ? "over" : diff.gt(0) ? "under" : "exact", diff.abs())
  }
  return { errors, result: { limit: money(Decimal.max(0, room)), rows } }
}
