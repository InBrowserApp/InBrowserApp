import { useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Metrics } from "./core/cost"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CpcCpaCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const example = "120\t240\t8\n60\t60\t0"
  const area = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [showErrors, setShowErrors] = useState(false)
  const analysis = useMemo(() => calculate(input, lang), [input, lang])
  const result = analysis.kind === "valid" ? analysis : null
  const empty = analysis.kind === "empty"
  const error =
    analysis.kind === "limit"
      ? m.limit
      : showErrors && (analysis.kind === "range" || analysis.kind === "invalid")
        ? m[analysis.kind].replace("{line}", analysis.line.toLocaleString(lang))
        : null
  const counts = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 20,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumSignificantDigits: 6,
  })
  // Modern Intl accepts decimal strings without losing precision to a Number conversion.
  const formatMoney = money.format as (value: string | number) => string
  const formatCount = counts.format as (value: string | number) => string
  const headers = [
    m.line,
    m.spend,
    m.clicks,
    m.conversions,
    "CPC",
    "CPA",
    m.rate,
  ]
  function format({ spend, clicks, conversions, cpc, cpa, rate }: Metrics) {
    // Keep six decimal places for large amounts and eight significant digits for small ones.
    const price = (n: typeof cpc) =>
      n
        ? formatMoney(n.toSignificantDigits(Math.max(8, n.e + 7)).toFixed())
        : "—"
    return [
      formatMoney(spend.toFixed()),
      formatCount(clicks.toFixed()),
      conversions ? formatCount(conversions.toFixed()) : "—",
      price(cpc),
      price(cpa),
      rate ? percent.format(rate.toNumber()) : "—",
    ]
  }
  const totals = result ? format(result.overall) : Array<string>(6).fill("—")
  const breakdown =
    result?.rows.map(({ line, stats }) => [
      formatCount(line),
      ...format(stats),
    ]) ?? []
  const missingTotal = totals.includes("—")
  function copy() {
    const rows = [headers, ...breakdown]
    if (breakdown.length > 1) rows.push([m.total, ...totals])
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
        <p id={id + "-order"} className="text-sm font-medium">
          {m.order}
        </p>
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
          aria-describedby={id + "-order " + id + "-hint"}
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
        <dl aria-live="polite" className="grid gap-2">
          {[m.spend, m.clicks, m.conversions, m.cpc, m.cpa, m.rate].map(
            (label, i) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd
                  className={
                    i === 3 || i === 4
                      ? "text-2xl font-semibold"
                      : "font-medium"
                  }
                >
                  <bdi dir="ltr">{totals[i]}</bdi>
                </dd>
              </div>
            )
          )}
        </dl>
        {result && missingTotal && (
          <p className="text-sm text-muted-foreground">{m.undefined}</p>
        )}
      </div>
      {breakdown.length > 1 && (
        <div
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling across the campaign table.
          tabIndex={0}
          role="region"
          aria-label={m.breakdown}
          className="max-h-80 overflow-auto rounded-xl border md:col-span-2"
        >
          <table className="w-full text-end text-sm whitespace-nowrap tabular-nums">
            <caption className="p-3 text-start font-medium">
              {m.breakdown}
              {!missingTotal && breakdown.some((row) => row.includes("—")) && (
                <span className="block font-normal text-muted-foreground">
                  {m.undefined}
                </span>
              )}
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
