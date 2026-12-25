import { useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/ctr"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CtrCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const example = "30\t1000\n10\t100"
  const area = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [showErrors, setShowErrors] = useState(false)
  const analysis = useMemo(() => calculate(input, lang), [input, lang])
  const result = analysis.kind === "valid" ? analysis : null
  const empty = analysis.kind === "empty"
  const error =
    analysis.kind === "limit"
      ? m.limit
      : analysis.kind === "zero" || (showErrors && analysis.kind === "invalid")
        ? m[analysis.kind].replace("{line}", analysis.line.toLocaleString(lang))
        : null
  const counts = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumSignificantDigits: 6,
  })
  const rate = (clicks: bigint, impressions: bigint) =>
    percent.format(Number(clicks) / Number(impressions))
  const overall = result ? rate(result.clicks, result.impressions) : ""
  const headers = [m.line, m.clicks, m.impressions, m.rate]
  const breakdown =
    result?.rows.map(({ line, clicks, impressions }) => [
      counts.format(line),
      counts.format(clicks),
      counts.format(impressions),
      rate(clicks, impressions),
    ]) ?? []
  const clicks = result ? counts.format(result.clicks) : "—"
  const impressions = result ? counts.format(result.impressions) : "—"
  function copy() {
    const rows = [headers, ...breakdown]
    if (breakdown.length > 1) rows.push([m.total, clicks, impressions, overall])
    return rows.map((row) => row.join("\t")).join("\n")
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.input}
          </Label>
          <Button
            type="button"
            variant={empty ? "outline" : "ghost"}
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : "")
              setShowErrors(false)
              area.current?.focus()
            }}
          >
            {empty ? (
              <BookOpen data-icon="inline-start" />
            ) : (
              <Eraser data-icon="inline-start" />
            )}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={area}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          placeholder={example}
          className="field-sizing-fixed min-h-36 grow resize-y overflow-auto font-mono leading-7 [tab-size:8]"
          value={input}
          onChange={(event) => setInput(event.currentTarget.value)}
          onBlur={() => setShowErrors(true)}
          onPaste={() => setShowErrors(true)}
          aria-invalid={!!error || undefined}
          aria-describedby={id + "-hint"}
        />
        <div id={id + "-hint"} className="grid gap-1 text-sm">
          <p className="text-muted-foreground">{m.hint}</p>
          {error && (
            <p role="status" className="text-destructive">
              {error}
            </p>
          )}
        </div>
      </div>
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.overall}</span>
          <ToolCopyButton
            key={input}
            disabled={!result}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div role="status" className="border-b pb-4 text-3xl font-semibold">
          <span className="sr-only">{m.overall} </span>
          <bdi dir="ltr">{overall || "—"}</bdi>
        </div>
        <dl className="grid gap-3">
          {[
            [m.clicks, clicks],
            [m.impressions, impressions],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-lg font-semibold">
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        {result?.warning && (
          <p role="status" className="text-sm">
            {m.warning.replace("{line}", result.warning.toLocaleString(lang))}
          </p>
        )}
      </div>
      {breakdown.length > 1 && (
        <div className="max-h-80 overflow-auto rounded-xl border md:col-span-2">
          <table className="w-full text-end text-sm tabular-nums">
            <caption className="p-3 text-start font-medium">
              {m.breakdown}
            </caption>
            <thead className="sticky top-0 bg-muted">
              <tr>
                {headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-2 py-2 text-end font-medium sm:px-4"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {breakdown.map(([line, ...values]) => (
                <tr key={line} className="border-t">
                  <th
                    scope="row"
                    className="px-2 py-2 text-end font-normal text-muted-foreground sm:px-4"
                  >
                    {line}
                  </th>
                  {values.map((v, i) => (
                    <td key={i} className="px-2 py-2 whitespace-nowrap sm:px-4">
                      <bdi dir="ltr">{v}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
