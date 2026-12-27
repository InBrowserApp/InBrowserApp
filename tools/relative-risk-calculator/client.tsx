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
    const magnitude = Math.abs(value)
    return value.toLocaleString(lang, {
      maximumSignificantDigits,
      notation:
        magnitude >= 1e7 || (magnitude > 0 && magnitude < 1e-4)
          ? "scientific"
          : "standard",
    })
  }
  function bounds([low, high]: readonly [number, number]) {
    return show(low) + " – " + show(high)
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
        [m.rrInterval, intervals ? bounds(intervals.rr) : "—"],
        [m.odds, show(result.odds)],
        [m.oddsInterval, intervals ? bounds(intervals.odds) : "—"],
        [m.riskA, percent.format(result.riskA)],
        [m.riskB, percent.format(result.riskB)],
        [m.difference, show(result.difference, 9)],
      ],
      note: !intervals
        ? m.zero
        : small
          ? m.orientation + " " + m.small
          : m.orientation,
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
