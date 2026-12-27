import {
  CountTable,
  formatters,
  parseCounts,
} from "@tool/fishers-exact-test-calculator/count-table"
import { mcnemar } from "./core/mcnemar"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["18", "2", "12", "18"]

export default function McNemarTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const { show, probability } = formatters(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function summarize(cells: string[]) {
    const { counts, error, invalid } = parseCounts(cells)
    if (!counts) return { error: error ? m[error] : undefined, invalid }
    const [a, b, c, d] = counts
    const total = a + b + c + d
    if (!total) return { error: m.zero }
    const exact = mcnemar(b, c)
    return {
      stats: [
        [m.two, exact ? probability(exact.two, exact.sum) : "—"],
        [m.discordant, show(b + c)],
        [m.lost, show(b)],
        [m.gained, show(c)],
        [m.before, percent.format((a + b) / total)],
        [m.after, percent.format((a + c) / total)],
        [m.total, show(total)],
      ],
      note: exact ? m.orientation : m.unchanged,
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
