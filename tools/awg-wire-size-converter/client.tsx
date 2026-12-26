import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  chart,
  convertInput,
  dimensions,
  lookup,
  precision,
  type Dimension,
} from "./core/wire"
import type english from "./messages/en.json"

export type Messages = typeof english
type Unit = "awg" | Dimension
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const units = { mm: "mm", inch: "in", area: "mm²" }

export default function AwgWireSizeConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [from, setFrom] = useState<Unit>("awg")
  const [gauge, setGauge] = useState("12")
  const [draft, setDraft] = useState<{ unit: Dimension; raw: string }>()
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: precision,
  }).format
  const selected = chart.find((row) => row.awg === gauge)!
  const value =
    from === "awg"
      ? ""
      : draft
        ? convertInput(draft.unit, draft.raw, from, lang)
        : format(selected[from])
  const match =
    from === "awg" || !draft
      ? selected
      : value
        ? lookup(draft.unit, draft.raw, lang, from)
        : "empty"
  const result = typeof match === "string" ? null : match
  const heading = from === "awg" ? m.size : m.nearest
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = result
    ? [
        ...(from === "awg"
          ? []
          : [`${m.from}: ${isolate(`${value.trim()} ${units[from]}`)}`]),
        `${heading}: ${isolate(`${result.awg} AWG`)}`,
        ...dimensions.map((k) => `${m[k]}: ${format(result[k])}`),
      ].join("\n")
    : ""
  const error = match === "invalid" || match === "range"
  return (
    <div className="grid gap-4 [overflow-wrap:anywhere]">
      <div className="grid gap-4 md:grid-cols-2">
        <div className={panel}>
          <Label htmlFor={id}>{m.from}</Label>
          <select
            id={id}
            className={select}
            value={from}
            onChange={(e) => {
              const next = e.target.value as Unit
              if (next === "awg") setGauge(result?.awg ?? gauge)
              setFrom(next)
            }}
          >
            {(["awg", ...dimensions] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
          <Label htmlFor={id + "-input"}>
            {from === "awg" ? "AWG" : units[from]}
          </Label>
          {from === "awg" ? (
            <select
              id={id + "-input"}
              dir="ltr"
              className={select}
              value={gauge}
              onChange={(e) => {
                setGauge(e.target.value)
                setDraft(undefined)
              }}
            >
              {chart.map((row) => (
                <option key={row.awg}>{row.awg}</option>
              ))}
            </select>
          ) : (
            <Input
              id={id + "-input"}
              className="h-11"
              dir="ltr"
              inputMode="decimal"
              maxLength={32}
              value={value}
              onChange={(e) => setDraft({ unit: from, raw: e.target.value })}
              aria-description={m[from]}
              aria-invalid={error}
              aria-describedby={error ? id + "-feedback" : undefined}
            />
          )}
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        <div className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{heading}</h2>
            {result && (
              <ToolCopyButton
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 max-w-full whitespace-normal"
                key={copy}
                value={copy}
              />
            )}
          </div>
          <div aria-live="polite" aria-atomic="true" id={id + "-feedback"}>
            {result ? (
              <>
                <div
                  dir="ltr"
                  className="rounded-lg bg-muted p-3 text-center text-2xl font-semibold"
                >
                  {result.awg} AWG
                </div>
                <dl className="divide-y tabular-nums">
                  {dimensions.map((k) => (
                    <div
                      key={k}
                      className="flex flex-wrap justify-between gap-x-3 py-2 text-sm"
                    >
                      <dt className="text-muted-foreground">{m[k]}</dt>
                      <dd dir="ltr" className="font-medium">
                        {format(result[k])}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              typeof match === "string" && (
                <p
                  className={
                    error ? "text-destructive" : "text-muted-foreground"
                  }
                >
                  {m[match]}{" "}
                  {match === "range" && from !== "awg" && (
                    <bdi dir="ltr" className="mt-1 block">
                      {format(chart[chart.length - 1]![from])} –{" "}
                      {format(chart[0]![from])} {units[from]}
                    </bdi>
                  )}
                </p>
              )
            )}
          </div>
        </div>
      </div>
      <details className="rounded-xl border">
        <summary className="cursor-pointer p-4 font-medium">{m.chart}</summary>
        <table
          className="w-full text-center text-sm tabular-nums"
          aria-label={m.chart}
          dir="ltr"
        >
          <thead className="sticky top-0">
            <tr className="border-y bg-muted">
              {["AWG", ...dimensions.map((k) => units[k])].map((k) => (
                <th key={k} scope="col" className="py-2">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.map((row) => (
              <tr
                key={row.awg}
                className={
                  row === result
                    ? "bg-primary/10 font-bold"
                    : "border-b last:border-0"
                }
              >
                <th scope="row" className="py-2">
                  {row.awg}
                </th>
                {dimensions.map((k) => (
                  <td key={k}>{format(row[k])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}
