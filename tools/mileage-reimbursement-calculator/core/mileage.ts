import { parseDecimalText } from "@workspace/localized-number"
import { writeCsv } from "@workspace/record-csv"

export type Trip = {
  date: string
  note: string
  distance: string
  round: boolean
}

function quantity(raw: string, lang: string, kind: "rate" | "distance") {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind === "empty") return null
  if (parsed.kind !== "valid") return "invalid"
  const rate = kind === "rate"
  const pattern = rate ? /^\d+(?:\.\d{0,4})?$/ : /^\d+(?:\.\d{0,2})?$/
  const n = Number(parsed.value)
  if (!pattern.test(parsed.value) || n <= 0 || n >= (rate ? 10000 : 100000))
    return "invalid"
  return Math.round(n * (rate ? 10000 : 100))
}

export function calculate<T extends Trip>(
  trips: T[],
  rawRate: string,
  lang: string
) {
  const rate = quantity(rawRate, lang, "rate")
  const rows = trips.map((trip) => {
    const distance = quantity(trip.distance, lang, "distance")
    if (typeof distance !== "number" || typeof rate !== "number")
      return { trip, distance, cents: null }
    const covered = distance * (trip.round ? 2 : 1)
    // Hundredths of a mile/km times ten-thousandths of a currency unit.
    // Round each line to cents before summing the claim.
    const cents = Math.floor((covered * rate + 5000) / 10000)
    return { trip, distance, covered, cents }
  })
  if (typeof rate !== "number" || !rows.every((r) => r.cents !== null))
    return { rows, rate, total: null }
  const total = {
    covered: rows.reduce((n, r) => n + r.covered, 0),
    cents: rows.reduce((n, r) => n + r.cents, 0),
  }
  return { rate, rows, total }
}

export function mileageCsv(
  { rows, total, rate }: ReturnType<typeof calculate>,
  unit: string,
  m: typeof import("../messages/en.json")
) {
  if (!total) return
  return writeCsv(
    [
      m.date,
      m.note,
      m.distance.replace("{unit}", unit),
      m.round,
      m.covered + " (" + unit + ")",
      m.rate.replace("{unit}", unit),
      m.amount,
    ],
    [
      ...rows.map(({ trip, distance, covered, cents }) => [
        trip.date,
        trip.note,
        distance / 100,
        trip.round ? m.yes : m.no,
        covered / 100,
        rate / 10000,
        (cents / 100).toFixed(2),
      ]),
      [
        "",
        m.total,
        "",
        "",
        total.covered / 100,
        "",
        (total.cents / 100).toFixed(2),
      ],
    ],
    /^[\s\uFEFF]*[=+@\-＝＋＠－\t\r\n]/
  )
}
