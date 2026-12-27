import { useState } from "react"
import { PairedMeasurements } from "@workspace/ui/components/tool/paired-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { analyze, example, formatResult } from "./core/paired"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = ["p", "mean", "interval", "pairs", "sd", "t", "df"] as const
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function PairedTTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [text, setText] = useState("")
  const result = analyze(text, lang)
  const values = result.error ? null : formatResult(result, lang)
  const issue =
    result.error && result.error !== "empty" && result.error !== "few"
      ? result.error === "invalid"
        ? m.invalid.replace("{row}", result.row.toLocaleString(lang))
        : m[result.error]
      : null
  const copy = values
    ? [
        m.title,
        m.direction,
        ...rows.map((key) => m[key] + " — " + values[key]),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <PairedMeasurements
        messages={m}
        text={text}
        setText={setText}
        example={example}
        issue={issue}
      />
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          {values && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.direction}</p>
        <div role="status">
          {values ? (
            <dl className="divide-y">
              {rows.map((key) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
                >
                  <dt className="text-sm">{m[key]}</dt>
                  <dd dir="ltr" className="font-semibold tabular-nums">
                    {values[key]}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {issue ? "—" : result.error === "few" ? m.few : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
