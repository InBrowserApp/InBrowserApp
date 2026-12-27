import { useState } from "react"
import { PairedMeasurements } from "@workspace/ui/components/tool/paired-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { analyze, example } from "./core/signed"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = [
  "p",
  "w",
  "positive",
  "negative",
  "pairs",
  "zeros",
  "used",
] as const
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function WilcoxonSignedRankTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [text, setText] = useState("")
  const result = analyze(text, lang)
  const show = new Intl.NumberFormat(lang, { maximumSignificantDigits: 8 })
    .format
  const values = result.error
    ? null
    : {
        ...result,
        p:
          result.p < 1e-10
            ? "< " + show(1e-10)
            : result.p > 0.99999999
              ? result.p.toLocaleString(lang, { maximumSignificantDigits: 15 })
              : show(result.p),
      }
  const issue =
    result.error && result.error !== "empty"
      ? result.error === "invalid"
        ? m.invalid.replace("{row}", show(result.row))
        : m[result.error]
      : null
  const copy = values
    ? [
        m.title,
        m.direction,
        m[values.method],
        ...rows.map((key) => {
          const value = key === "p" ? values.p : show(values[key])
          return (
            m[key] +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
          )
        }),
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
            <>
              <p className="text-sm text-muted-foreground">
                {m[values.method]}
              </p>
              <dl className="divide-y">
                {rows.map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
                  >
                    <dt className="text-sm">{m[key]}</dt>
                    <dd dir="ltr" className="font-semibold tabular-nums">
                      {key === "p" ? values.p : show(values[key])}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {issue ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
