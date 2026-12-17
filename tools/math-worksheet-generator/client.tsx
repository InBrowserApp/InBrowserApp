import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Shuffle } from "@workspace/ui/icons"
import {
  counts,
  generate,
  initial,
  operations,
  symbols,
  type Settings,
} from "./core/drill"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark disabled:opacity-50"

export default function MathWorksheetGenerator({
  messages: m,
}: {
  messages: Messages
  lang: string
}) {
  const [settings, setSettings] = useState(initial)
  const [questions, setQuestions] = useState<ReturnType<
    typeof generate
  > | null>(null)
  const [paper, setPaper] = useState("A4")
  const [include, setInclude] = useState(false)
  const [revision, setRevision] = useState(0)
  const [answers, setAnswers] = useState(false)
  useEffect(() => setQuestions(generate(initial)), [])
  const { selected } = settings
  function update(next: Settings) {
    setSettings(next)
    setQuestions(generate(next))
    setAnswers(false)
    setRevision((n) => n + 1)
  }
  function select(
    key: "limit" | "factor" | "count",
    values: number[],
    disabled = false
  ) {
    return (
      <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
        {m[key]}
        <select
          className={selectClass}
          disabled={disabled}
          value={settings[key]}
          onChange={(e) =>
            update({ ...settings, [key]: Number(e.target.value) })
          }
        >
          {values.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
    )
  }
  function sheet(show: boolean) {
    return (
      <section className="drill-sheet">
        <h2>{show ? m.key : m.title}</h2>
        <div
          className="drill-info"
          style={{ visibility: show ? "hidden" : "visible" }}
        >
          <span>{m.name}</span>
          <span>{m.date}</span>
        </div>
        <ol dir="ltr">
          {questions!.map(({ a, b, op, answer }, i) => (
            <li key={i}>
              <span>{i + 1}.</span> {a} {symbols[op]} {b} ={" "}
              <strong>{show ? answer : null}</strong>
            </li>
          ))}
        </ol>
      </section>
    )
  }
  const enabled = !!questions?.length
  return (
    <fieldset
      disabled={!questions}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="flex min-w-0 flex-wrap gap-2 md:grid md:grid-cols-4">
          <legend className="mb-2 font-medium">{m.operations}</legend>
          {operations.map((op) => {
            const checked = selected.includes(op)
            return (
              <label
                key={op}
                className="flex min-h-11 flex-auto cursor-pointer items-center gap-2 rounded-lg border px-2 py-1 text-sm font-medium has-checked:border-primary has-checked:bg-muted max-md:min-w-[40%]"
              >
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-primary"
                  checked={checked}
                  onChange={() =>
                    update({
                      ...settings,
                      selected: checked
                        ? selected.filter((o) => o !== op)
                        : [...selected, op],
                    })
                  }
                />
                <span aria-hidden="true" className="text-lg">
                  {symbols[op]}
                </span>
                {m[op]}
              </label>
            )
          })}
        </fieldset>
        <div className="grid min-w-0 grid-cols-2 items-end gap-3 md:grid-cols-4">
          {select(
            "limit",
            [10, 20, 100],
            !selected.includes("add") && !selected.includes("subtract")
          )}
          {select(
            "factor",
            [10, 12, 20],
            !selected.includes("multiply") && !selected.includes("divide")
          )}
          {select("count", counts)}
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.paper}
            <select
              className={selectClass}
              value={paper}
              onChange={(e) => setPaper(e.target.value)}
            >
              <option>A4</option>
              <option value="Letter">{m.letter}</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex min-h-10 grow cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0 accent-primary"
              checked={include}
              onChange={(e) => setInclude(e.target.checked)}
            />
            {m.include}
          </label>
          <Button
            variant="outline"
            className="h-auto min-h-11 max-w-full whitespace-normal max-sm:grow"
            disabled={!enabled}
            onClick={() => update(settings)}
          >
            <Shuffle />
            {m.shuffle}
          </Button>
          <Button
            className="h-auto min-h-11 max-w-full whitespace-normal max-sm:grow"
            disabled={!enabled}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
      </div>
      {enabled ? (
        <>
          <div className="flex flex-wrap justify-center gap-1">
            {[false, true].map((show) => (
              <Button
                key={String(show)}
                className="h-auto min-h-10 whitespace-normal"
                variant={answers === show ? "outline" : "ghost"}
                aria-pressed={answers === show}
                onClick={() => setAnswers(show)}
              >
                {show ? m.key : m.sheet}
              </Button>
            ))}
          </div>
          {sheet(answers)}
          {createPortal(
            <div className="drill-print" data-size={paper}>
              {sheet(false)}
              {include && sheet(true)}
            </div>,
            document.body
          )}
        </>
      ) : (
        questions && (
          <p role="alert" className="text-center text-sm text-destructive">
            {m.empty}
          </p>
        )
      )}
      <div role="status" className="sr-only">
        {enabled && revision > 0 && <span key={revision}>{m.changed}</span>}
      </div>
    </fieldset>
  )
}
