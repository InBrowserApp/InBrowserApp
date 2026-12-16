import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, grades, type Course, type Previous } from "./core/gpa"
import type english from "./messages/en.json"
export type Messages = typeof english
type Row = Course & { id: number }
const example: Row[] = [
  { id: 1, grade: "A", credits: "3" },
  { id: 2, grade: "B+", credits: "4" },
  { id: 3, grade: "B", credits: "2" },
]
const empty: Previous = { gpa: "", credits: "" }
const columns =
  "grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_2.5rem] items-center gap-2"
export default function GpaCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(4)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rows, setRows] = useState(example)
  const [previous, setPrevious] = useState(empty)
  const { result, errors } = calculate(rows, previous, lang)
  const blank =
    rows.length === 1 && !rows[0]!.credits && !previous.credits && !previous.gpa
  const output = ["semester", "cumulative", "total", "points"] as const
  const copy = result
    ? output
        .filter((k) => result[k])
        .map((k) => m[k] + ": " + result[k])
        .join("\n")
    : ""
  function focus(row: Row) {
    requestAnimationFrame(() => document.getElementById(id + row.id)?.focus())
  }
  function update(row: Row, change: Partial<Course>) {
    setRows(rows.map((r) => (r === row ? { ...row, ...change } : r)))
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[1.2fr_1fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.courses}</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              const values: Row[] = blank
                ? example
                : [{ id: 1, grade: "A", credits: "" }]
              setRows(values)
              setPrevious(empty)
              focus(values[0]!)
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-2">
          <div className={columns + " text-sm font-medium"} aria-hidden="true">
            <span>{m.grade}</span>
            <span>{m.credits}</span>
          </div>
          {rows.map((row, i) => {
            const number = (i + 1).toLocaleString(lang)
            return (
              <div key={row.id} className={columns}>
                <select
                  dir="ltr"
                  id={id + row.id}
                  className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base"
                  aria-label={m.grade + " " + number}
                  value={row.grade}
                  onChange={(e) =>
                    update(row, { grade: e.target.value as Course["grade"] })
                  }
                >
                  {Object.entries(grades).map(([grade, value]) => (
                    <option key={grade} value={grade}>
                      {grade} ·{" "}
                      {value.toLocaleString(lang, { minimumFractionDigits: 1 })}
                    </option>
                  ))}
                </select>
                <Input
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 md:text-base"
                  aria-label={m.credits + " " + number}
                  aria-invalid={errors.rows[i]}
                  aria-describedby={
                    errors.rows[i] ? id + "creditsError" : undefined
                  }
                  value={row.credits}
                  onChange={(e) => update(row, { credits: e.target.value })}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10"
                  disabled={rows.length === 1}
                  aria-label={m.remove + " " + number}
                  onClick={() => {
                    const remaining = rows.filter((r) => r !== row)
                    setRows(remaining)
                    focus(remaining[i] ?? remaining[i - 1]!)
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
            )
          })}
          {errors.rows.includes(true) && (
            <p
              role="alert"
              id={id + "creditsError"}
              className="text-sm text-destructive"
            >
              {m.creditError}
            </p>
          )}
          <Button
            variant="outline"
            className="h-auto min-h-11 whitespace-normal"
            onClick={() => {
              const row: Row = { id: next.current++, grade: "A", credits: "" }
              setRows([...rows, row])
              focus(row)
            }}
          >
            <Plus />
            {m.add}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t pt-4">
          <span className="col-span-2 font-medium">{m.prior}</span>
          {(["gpa", "credits"] as const).map((key) => {
            const name = key === "gpa" ? "priorGpa" : "priorCredits"
            return (
              <div
                key={key}
                className="row-span-3 grid grid-rows-subgrid gap-2"
              >
                <Label className="leading-snug" htmlFor={id + key}>
                  {m[name]}
                </Label>
                <Input
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 md:text-base"
                  id={id + key}
                  value={previous[key]}
                  aria-invalid={errors[name]}
                  aria-describedby={
                    errors[name] ? id + key + "Error" : undefined
                  }
                  onChange={(e) =>
                    setPrevious({ ...previous, [key]: e.target.value })
                  }
                />
                {errors[name] && (
                  <p
                    id={id + key + "Error"}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {key === "gpa" ? m.gpaError : m.creditError}
                  </p>
                )}
              </div>
            )
          })}
          {errors.pair && (
            <p
              role="status"
              className="col-span-2 text-sm text-muted-foreground"
            >
              {m.pair}
            </p>
          )}
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <dl className="grid grid-cols-2 gap-4" aria-live="polite">
          {output.map((k, i) => (
            <div key={k} className="row-span-2 grid grid-rows-subgrid gap-1">
              <dt
                className={
                  i < 2 ? "font-medium" : "text-sm text-muted-foreground"
                }
              >
                {m[k]}
              </dt>
              <dd
                className={
                  i < 2
                    ? "text-3xl font-semibold tabular-nums"
                    : "text-xl tabular-nums"
                }
              >
                <bdi dir="ltr">{result?.[k] ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.scale}</p>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
        />
      </div>
    </div>
  )
}
