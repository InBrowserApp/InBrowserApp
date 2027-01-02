import Papa from "papaparse"
import { parseISODateInput } from "@workspace/calendar-date"

function totals() {
  return { orders: 0, total: 0n, largest: 0n }
}
export type Stats = ReturnType<typeof totals>
type History = {
  currencies: Map<string, Map<string, Stats>>
  skipped: number
  canceled: number
}
export type Result = History | "invalid" | "empty" | "limit"

function add(stats: Stats, amount: bigint, count = 1, largest = amount) {
  stats.orders += count
  stats.total += amount
  if (largest > stats.largest) stats.largest = largest
}

export function parse(text: string): Result {
  // Bound field-array allocation before Papa parses a malformed, delimiter-heavy line.
  let start = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "\n" || text[i] === "\r") start = i + 1
    else if (i - start >= 65536) return "invalid"
  }
  const orders = new Map<
    string,
    Map<string, { date: string; amount: bigint }>
  >()
  let skipped = 0,
    canceled = 0,
    count = 0,
    width = 0
  let error: "invalid" | "limit" | undefined
  let id = 0,
    date = 0,
    currency = 0,
    amount = 0,
    status = 0,
    shipment = 0
  Papa.parse<string[]>(text, {
    delimiter: ",",
    skipEmptyLines: true,
    fastMode: false,
    step({ data, errors }, parser) {
      function stop(reason: "invalid" | "limit") {
        error = reason
        parser.abort()
      }
      if (errors.length || (width && data.length !== width))
        return stop("invalid")
      if (!width) {
        width = data.length
        if (width > 256) return stop("invalid")
        const h = data.map((k) => k.trim().toLowerCase())
        const column = (key: string) => h.indexOf(key)
        id = column("order id")
        date = column("order date")
        currency = column("currency")
        amount = column("total owed")
        if (amount < 0) amount = column("total amount")
        status = column("order status")
        shipment = column("shipment status")
        if (
          [id, date, currency, amount].includes(-1) ||
          [id, date, currency, amount, status, shipment].some(
            (i) => i >= 0 && h.lastIndexOf(h[i]!) !== i
          )
        )
          return stop("invalid")
        return
      }
      if (++count > 100000) return stop("limit")
      if (
        [status, shipment].some(
          (i) => i >= 0 && /^cancell?ed$/i.test(data[i]!.trim())
        )
      ) {
        canceled++
        return
      }
      const key = data[id]!.trim()
      const rawCode = data[currency]!.trim()
      const day = data[date]!.trim().split(/[T ]/, 1)[0]!
      const raw = data[amount]!.trim()
      if (
        !key ||
        !/^[A-Za-z]{3}$/.test(rawCode) ||
        !parseISODateInput(day) ||
        !/^\d{1,16}(?:\.\d{1,4})?$/.test(raw)
      ) {
        skipped++
        return
      }
      const [whole, fraction = ""] = raw.split(".")
      const value = BigInt(whole! + fraction.padEnd(4, "0"))
      const code = rawCode.toUpperCase()
      const group =
        orders.get(code) ?? new Map<string, { date: string; amount: bigint }>()
      orders.set(code, group)
      if (orders.size > 50) return stop("limit")
      const order = group.get(key)
      if (order) {
        if (order.date !== day) return stop("invalid")
        order.amount += value
      } else group.set(key, { date: day, amount: value })
    },
  })
  if (error) return error
  if (!width) return "invalid"
  if (!orders.size) return "empty"
  // Keep order identifiers in the worker. Only pass monthly aggregates to the UI.
  const currencies: History["currencies"] = new Map()
  for (const [code, group] of orders) {
    const months = new Map<string, Stats>()
    for (const { date, amount } of group.values()) {
      const key = date.slice(0, 7)
      const stats = months.get(key) ?? totals()
      months.set(key, stats)
      add(stats, amount)
    }
    currencies.set(code, months)
  }
  return { currencies, skipped, canceled }
}

export function report(months: Map<string, Stats>, year: string) {
  const periods = new Map<string, Stats>()
  const total = totals()
  for (const [month, s] of months) {
    if (!month.startsWith(year)) continue
    const key = year ? month : month.slice(0, 4)
    const period = periods.get(key) ?? totals()
    periods.set(key, period)
    add(period, s.total, s.orders, s.largest)
    add(total, s.total, s.orders, s.largest)
  }
  const keys = [...periods.keys()].sort()
  if (!year) keys.reverse()
  return { total, rows: keys.map((k) => [k, periods.get(k)!] as const) }
}
