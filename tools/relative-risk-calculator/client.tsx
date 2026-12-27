import {
  CountTable,
  parseCounts,
} from "@tool/fishers-exact-test-calculator/count-table"
import { compare } from "./core/risk"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["20", "80", "10", "90"]

export default function RelativeRiskCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumSignificantDigits: 9,
  })
  function show(value: number, maximumSignificantDigits = 6) {
    if (Number.isNaN(value)) return "—"
    // Keep the side of 1 visible for ratios and confidence limits.
    const distance = Math.abs(value - 1)
    if (distance > 0 && distance < 1e-5)
      maximumSignificantDigits = 5 - Math.floor(Math.log10(distance))
    const magnitude = Math.abs(value)
    return value.toLocaleString(lang, {
      maximumSignificantDigits,
      notation:
        magnitude >= 1e7 || (magnitude > 0 && magnitude < 1e-4)
          ? "scientific"
          : "standard",
    })
  }
  function bounds(interval?: readonly [number, number]) {
    return interval ? show(interval[0]) + " – " + show(interval[1]) : "—"
  }
  function summarize(cells: string[]) {
    const { counts, error, invalid } = parseCounts(cells, 100_000_000)
    if (!counts) return { error: error ? m[error] : undefined, invalid }
    const result = compare(...counts)
    if (!result) return { error: m.margin }
    const { intervals, small } = result
    return {
      stats: [
        [m.rr, show(result.rr)],
        [m.rrInterval, bounds(intervals?.rr)],
        [m.odds, show(result.odds)],
        [m.oddsInterval, bounds(intervals?.odds)],
        [m.riskA, percent.format(result.riskA)],
        [m.riskB, percent.format(result.riskB)],
        [m.difference, show(result.difference, 9)],
      ],
      note: !intervals
        ? m.zero
        : small
          ? m.orientation + " " + m.small
          : undefined,
    }
  }
  return (
    <CountTable
      lang={lang}
      messages={m}
      example={example}
      summarize={summarize}
    />
  )
}
