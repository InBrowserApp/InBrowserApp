import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  pasteTable,
  type Counts,
  type Field,
} from "./core/matrix"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { tn: "90", fp: "10", fn: "20", tp: "80" }
const blank = { tn: "", fp: "", fn: "", tp: "" }
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const scores = [
  "accuracy",
  "f1",
  "precision",
  "recall",
  "specificity",
  "fpr",
  "balanced",
  "total",
] as const
export default function ConfusionMatrixCalculator({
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
  const [input, setInput] = useState<Counts>(example)
  const [badPaste, setBadPaste] = useState(false)
  const { invalid, result, error } = calculate(input, lang)
  const empty = fields.every((k) => !input[k].trim())
  function update(next: Counts) {
    setBadPaste(false)
    setInput(next)
  }
  function cell(k: Field) {
    const bad = invalid.includes(k)
    return (
      <td className="p-1 align-top">
        <label className="grid gap-1 text-center text-xs font-medium text-muted-foreground">
          <bdi aria-hidden="true">{k.toUpperCase()}</bdi>
          <Input
            dir="ltr"
            className="h-11 min-w-0 px-1 text-center text-base text-foreground tabular-nums md:text-base"
            ref={k === "tn" ? first : undefined}
            aria-label={m[k] + " (" + k.toUpperCase() + ")"}
            inputMode="numeric"
            autoComplete="off"
            aria-invalid={bad}
            aria-describedby={bad || badPaste ? id : undefined}
            value={input[k]}
            onChange={(e) => update({ ...input, [k]: e.target.value })}
            onFocus={(e) => e.currentTarget.select()}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text")
              if (!text.includes("\t") && !/[\n\r,[]/.test(text.trim())) return
              e.preventDefault()
              const table = pasteTable(text)
              if (table) update(table)
              else setBadPaste(true)
            }}
          />
        </label>
      </td>
    )
  }
  const pct = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function format(k: (typeof scores)[number], v: number | null) {
    if (v === null) return "—"
    if (k === "total") return v.toLocaleString(lang)
    if (v > 0 && v < 0.0001) return "< " + pct.format(0.0001)
    if (v < 1 && v > 0.9999) return "> " + pct.format(0.9999)
    // Remove floating-point noise at half-way percentage values.
    return pct.format(Number(v.toPrecision(15)))
  }
  const rows =
    result && !badPaste
      ? scores.map((k) => ({ key: k, value: format(k, result[k]) }))
      : []
  const undefinedScore = rows.some((r) => r.value === "—")
  const line = (name: string, value: string) =>
    name +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = rows.length
    ? [
        ...fields.map((k) => line(k.toUpperCase(), input[k].trim())),
        ...rows.map(({ key, value }) => line(m[key], value)),
        ...(undefinedScore ? [m.undefined] : []),
      ].join("\n")
    : ""
  const issue = badPaste ? m.shape : error ? m[error] : null
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.counts}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              flushSync(() => update(empty ? example : blank))
              first.current?.focus()
              if (empty) first.current?.select()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <table
          dir="ltr"
          aria-label={m.counts}
          className="w-full table-fixed text-center text-sm [&_th]:p-1 [&_th]:font-medium"
        >
          <thead>
            <tr>
              <td />
              <th dir="auto" scope="colgroup" colSpan={2} className="border-b">
                {m.predicted}
              </th>
            </tr>
            <tr>
              <th dir="auto" className="text-muted-foreground">
                {m.actual}
              </th>
              <th dir="auto" scope="col">
                {m.negative}
              </th>
              <th dir="auto" scope="col">
                {m.positive}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th dir="auto" scope="row">
                {m.negative}
              </th>
              {cell("tn")}
              {cell("fp")}
            </tr>
            <tr>
              <th dir="auto" scope="row">
                {m.positive}
              </th>
              {cell("fn")}
              {cell("tp")}
            </tr>
          </tbody>
        </table>
        <p className="text-sm text-muted-foreground">{m.paste}</p>
        {issue && (
          <p
            id={id}
            role={error === "empty" && !badPaste ? "status" : "alert"}
            className={
              error === "empty" && !badPaste
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {issue}
          </p>
        )}
      </div>
      {copy && (
        <div className={panel}>
          <div aria-live="polite" aria-atomic="true" className="grid gap-3">
            <dl className="grid grid-cols-2 gap-4">
              {rows.map(({ key, value }) => (
                <div
                  key={key}
                  className="row-span-2 grid grid-rows-subgrid gap-1"
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd className="text-lg font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {undefinedScore && (
              <p className="text-sm text-muted-foreground">{m.undefined}</p>
            )}
          </div>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            className="h-10"
          />
        </div>
      )}
    </fieldset>
  )
}
