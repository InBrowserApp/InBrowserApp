import { CountTable, formatters } from "./count-table"
import { analyze } from "./core/fisher"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["1", "9", "11", "3"]

export default function FishersExactTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const { show, probability } = formatters(lang)
  function summarize(cells: string[]) {
    const { result, error, invalid } = analyze(cells)
    if (!result) return { error: error ? m[error] : undefined, invalid }
    return {
      stats: [
        [m.two, probability(result.two, result.sum)],
        [m.less, probability(result.less, result.sum)],
        [m.greater, probability(result.greater, result.sum)],
        [m.odds, show(result.odds)],
        [m.total, show(result.total)],
      ],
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
