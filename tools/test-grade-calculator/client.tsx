import { memo, useCallback, useState, useId, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Printer } from "@workspace/ui/icons"
import { grade, type Input as Values } from "./grade"
import type english from "./messages/en.json"
import "./chart.css"
export type Messages = typeof english

export default function TestGradeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [values, setValues] = useState({
    total: "20",
    missed: "3",
    threshold: "",
  })
  const id = useId()
  const select = useCallback(
    (missed: string) => setValues((previous) => ({ ...previous, missed })),
    []
  )
  const container = useRef<HTMLDivElement>(null)
  const { errors, rows, minimum, maximum, selected, threshold } = grade(
    values,
    lang
  )
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const total = rows ? rows.length - 1 : 0
  const index = selected?.missed
  useEffect(() => {
    const box = container.current
    const row = box?.querySelector("input:checked")?.closest("tr")
    if (!box || !row) return
    const bounds = box.getBoundingClientRect()
    const current = row.getBoundingClientRect()
    const header = box.querySelector("thead")!.offsetHeight
    if (current.top < bounds.top + header || current.bottom > bounds.bottom) {
      box.scrollTop += current.top - bounds.top - box.clientHeight / 2
    }
  }, [index, total, threshold])
  const outcome = (passed: boolean) => (passed ? m.pass : m.fail)
  function field(key: keyof Values) {
    const inputId = id + key
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={inputId} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={inputId}
          className="h-11 md:text-base"
          inputMode={key === "threshold" ? "decimal" : "numeric"}
          dir="ltr"
          autoComplete="off"
          placeholder={key === "threshold" ? m.optional : undefined}
          value={values[key]}
          aria-invalid={error}
          aria-describedby={error ? inputId + "error" : undefined}
          onFocus={(e) => e.target.select()}
          onChange={(e) =>
            setValues({
              ...values,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {error && (
          <p
            id={inputId + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[`${key}Error`]}
          </p>
        )}
      </div>
    )
  }
  function chart(print: boolean) {
    return (
      <table
        className="w-full table-fixed text-center text-sm tabular-nums"
        aria-label={m.chart}
      >
        <thead
          className={
            print ? "" : "sticky top-0 z-10 bg-muted text-xs sm:text-sm"
          }
        >
          {print && (
            <tr>
              <th colSpan={minimum === undefined ? 3 : 4}>
                {m.chart} · {m.total} {number.format(total)}
                {threshold !== undefined &&
                  " · " + m.threshold + " " + number.format(threshold)}
              </th>
            </tr>
          )}
          <tr>
            <th scope="col">{m.missed}</th>
            <th scope="col">{m.correct}</th>
            <th scope="col">{m.score}</th>
            {minimum !== undefined && <th scope="col">{m.result}</th>}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows?.map((row) => (
            <GradeRow
              key={row.missed}
              missed={number.format(row.missed)}
              correct={number.format(row.correct)}
              score={row.score}
              result={
                row.passed === undefined ? undefined : outcome(row.passed)
              }
              active={!print && row === selected}
              name={id}
              label={m.missed}
              select={print ? undefined : select}
            />
          ))}
        </tbody>
      </table>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
      <div className="grid min-w-0 gap-4">
        <fieldset
          disabled={!ready}
          className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
        >
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
            {field("total")}
            {field("missed")}
          </div>
          {field("threshold")}
        </fieldset>
        <div
          role="status"
          className="grid gap-3 rounded-xl border bg-muted/30 p-4 tabular-nums sm:p-5"
        >
          {selected ? (
            <>
              <p className="text-sm font-medium">{m.score}</p>
              <div className="flex flex-wrap items-center gap-3">
                <strong className="text-4xl" dir="ltr">
                  {selected.score}
                </strong>
                {selected.passed !== undefined && (
                  <span className="rounded-md border bg-background px-2 py-1 text-sm font-medium">
                    {outcome(selected.passed)}
                  </span>
                )}
              </div>
              <p>
                {m.correct}{" "}
                <bdi dir="ltr">
                  {number.format(selected.correct)} / {number.format(total)}
                </bdi>
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
          {minimum !== undefined && maximum !== undefined && (
            <dl className="grid gap-2 border-t pt-3 text-sm">
              <div className="flex justify-between gap-2">
                <dt>{m.minimum}</dt>
                <dd className="font-semibold">{number.format(minimum)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>{m.maximum}</dt>
                <dd className="font-semibold">{number.format(maximum)}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
      {rows && (
        <section className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{m.chart}</h2>
            <Button
              variant="outline"
              className="h-auto min-h-10 whitespace-normal"
              disabled={!ready || errors.threshold}
              onClick={() => window.print()}
            >
              <Printer aria-hidden />
              {m.print}
            </Button>
          </div>
          <div
            ref={container}
            className="grade-scroll max-h-[min(60svh,30rem)] min-w-0 overflow-auto rounded-xl border"
          >
            {chart(false)}
          </div>
          {ready &&
            createPortal(
              <div className="test-grade-sheet">{chart(true)}</div>,
              document.body
            )}
        </section>
      )}
    </div>
  )
}

// A selection change only affects the previous and next rows, even on a long chart.
const GradeRow = memo(function GradeRow({
  missed,
  correct,
  score,
  result,
  active,
  name,
  label,
  select,
}: {
  missed: string
  correct: string
  score: string
  result?: string
  active: boolean
  name: string
  label: string
  select?: (missed: string) => void
}) {
  return (
    <tr
      className={
        active ? "bg-primary text-primary-foreground" : "hover:bg-muted/60"
      }
    >
      <th scope="row">
        {select ? (
          <label className="flex min-h-11 cursor-pointer items-center justify-center gap-2">
            <input
              type="radio"
              name={name}
              className="size-4 cursor-pointer"
              checked={active}
              aria-label={label + " " + missed}
              onChange={() => select(missed)}
            />
            {missed}
          </label>
        ) : (
          missed
        )}
      </th>
      <td>{correct}</td>
      <td className="font-medium">{score}</td>
      {result && <td className="text-xs sm:text-sm">{result}</td>}
    </tr>
  )
})
