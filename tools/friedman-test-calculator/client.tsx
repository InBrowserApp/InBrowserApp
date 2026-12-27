import { useState } from "react"
import { PairedMeasurements } from "@workspace/ui/components/tool/paired-measurements"
import { RankTestResults } from "@workspace/ui/components/tool/rank-test-results"
import { analyze, example } from "./core/friedman"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function FriedmanTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [text, setText] = useState("")
  const result = analyze(text, lang)
  const issue =
    result.error === "invalid"
      ? m.invalid
          .replace("{row}", result.row.toLocaleString(lang))
          .replace("{column}", result.column.toLocaleString(lang))
      : result.error === "incomplete"
        ? m.incomplete.replace("{row}", result.row.toLocaleString(lang))
        : result.error === "constant" || result.error === "limit"
          ? m[result.error]
          : null
  const output = result.error ? null : report(result, m, lang)
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2 md:[&_textarea]:h-80">
      <PairedMeasurements
        messages={m}
        text={text}
        setText={setText}
        example={example}
        issue={issue}
      />
      <RankTestResults messages={m} output={output}>
        <p className="text-sm text-muted-foreground">
          {issue ? "—" : result.error === "few" ? m.few : m.empty}
        </p>
      </RankTestResults>
    </div>
  )
}

function report(
  r: Extract<ReturnType<typeof analyze>, { p: number }>,
  m: Messages,
  lang: string
) {
  const show = (n: number) =>
    n.toLocaleString(lang, { maximumSignificantDigits: 6 })
  const { p, q, df, w, n } = r
  const probability =
    p < 1e-12
      ? "< 10⁻¹²"
      : p.toLocaleString(lang, { maximumSignificantDigits: 8 })
  const stats = [
    [m.p, probability],
    [m.q, show(q)],
    [m.df, show(df)],
    [m.w, show(w)],
    [m.count, show(n)],
  ]
  const head = [m.condition, m.mean, m.sum]
  const rows = r.sums.map((sum, i) => [
    show(i + 1),
    (sum / n).toLocaleString(lang, { maximumFractionDigits: 6 }),
    sum.toLocaleString(lang),
  ])
  const warning = r.small ? m.small : ""
  return { stats, head, rows, warning }
}
