import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate, fields, type Field } from "./core/dcf"
import type english from "./messages/en.json"
export type Messages = typeof english
const defaultYears = 5
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const metrics = [
  "enterprise",
  "equity",
  "perShare",
  "forecast",
  "continuing",
  "weight",
] as const

export default function DcfCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(blank)
  const [years, setYears] = useState(defaultYears)
  const { result, errors } = calculate(input, years, lang)
  const empty = fields.every((k) => !input[k].trim())
  const headings = [m.year, m.flow, m.present]
  const year = new Intl.NumberFormat(lang).format
  const yearLabels = Array.from({ length: 10 }, (_, i) => year(i + 1))
  const rows = result?.rows.map((r, i) => [yearLabels[i], ...r])
  const invalid = fields.find((k) => errors[k])
  const primary = result?.perShare ? "perShare" : "equity"
  const summary = result ? metrics.filter((k) => result[k]) : []
  const copy =
    result && rows
      ? [
          ...fields
            .filter((k) => input[k].trim())
            .map((k) => [m[k], input[k].trim()]),
          [m.years, yearLabels[years - 1]],
          [],
          ...summary.map((k) => [m[k], result[k]]),
          ...(result.negative ? [[m.negative]] : []),
          [],
          headings,
          ...rows,
        ]
          .map((r) => r.join("\t"))
          .join("\n")
      : ""
  function reset(values: typeof blank) {
    set(values)
    setYears(defaultYears)
    first.current?.focus()
  }
  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + k} className="self-end leading-snug hyphens-auto">
          {m[k]}
        </Label>
        <Input
          id={id + k}
          dir="ltr"
          ref={k === "cash" ? first : undefined}
          required={k !== "shares" && k !== "debt"}
          autoComplete="off"
          inputMode={
            k === "cash" || k === "shares" || k === "rate" ? "decimal" : "text"
          }
          className="h-11 tabular-nums md:text-base"
          value={input[k]}
          onChange={(e) =>
            set({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + k + "error"
              : k === "cash" || k === "debt" || k === "shares"
                ? id + "hint"
                : undefined
          }
        />
        {error && (
          <p id={id + k + "error"} className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[5fr_6fr]">
      <fieldset disabled={!ready} className={panel} aria-labelledby={id}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id} className="font-medium">
            {m.inputs}
          </h2>
          <div className="flex flex-wrap gap-1">
            <Button
              variant="ghost"
              size="sm"
              className={action}
              disabled={!empty}
              onClick={() => reset(example)}
            >
              <BookOpen />
              {m.example}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              disabled={empty && years === defaultYears}
              onClick={() => reset(blank)}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
        </div>
        {field("cash")}
        <div className="grid min-w-0 gap-4 min-[360px]:grid-cols-2 min-[360px]:gap-y-1.5 min-[360px]:[&>div]:row-span-3 min-[360px]:[&>div]:grid-rows-subgrid">
          {field("growth")}
          <div className="grid min-w-0 gap-1.5">
            <Label
              className="self-end leading-snug hyphens-auto"
              htmlFor={id + "years"}
            >
              {m.years}
            </Label>
            <select
              id={id + "years"}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="h-11 w-full rounded-md border border-input bg-background px-3 focus-visible:ring-2 focus-visible:ring-ring"
            >
              {yearLabels.map((label, i) => (
                <option key={i} value={i + 1}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          {field("rate")}
          {field("terminal")}
          {field("debt")}
          {field("shares")}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <p
          role="status"
          className={
            result && !result.negative
              ? "sr-only"
              : "text-sm text-muted-foreground"
          }
        >
          {result
            ? result.negative
              ? m.negative
              : `${m[primary]} ${result[primary]}`
            : invalid
              ? m[invalid] + " · " + m[errors[invalid]!]
              : m.empty}
        </p>
        {result && (
          <dl className="grid min-w-0 gap-2">
            {summary.map((k) => (
              <div
                key={k}
                className={
                  "flex flex-wrap justify-between gap-x-3 " +
                  (k === "enterprise" || k === "equity" || k === "perShare"
                    ? "font-medium"
                    : "text-sm text-muted-foreground")
                }
              >
                <dt>{m[k]}</dt>
                <dd>
                  <bdi dir="ltr">{result[k]}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {rows && (
          <div className="min-w-0 overflow-x-auto">
            <table className="w-full text-end text-sm">
              <thead>
                <tr>
                  {headings.map((h, i) => (
                    <th
                      scope="col"
                      key={h}
                      className={
                        "pe-1 pb-2 text-end font-medium [overflow-wrap:normal] " +
                        (i === 0 ? "w-1/5 min-w-12 text-start" : "")
                      }
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([year, ...values]) => (
                  <tr className="border-t" key={year}>
                    <th scope="row" className="py-2 text-start font-normal">
                      {year}
                    </th>
                    {values.map((v, i) => (
                      <td key={i} className="ps-2 pe-1 whitespace-nowrap">
                        <bdi dir="ltr">{v}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
