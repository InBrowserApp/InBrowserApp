import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Shuffle } from "@workspace/ui/icons"
import { generate, intervals, clock, type Interval } from "./core/clocks"
import { Face } from "./face"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark disabled:opacity-50"

export default function TellingTimeWorksheetGenerator({
  messages: m,
}: {
  messages: Messages
  lang: string
}) {
  const [interval, setIntervalKey] = useState<Interval>("quarter")
  const [draw, setDraw] = useState(false)
  const [questions, setQuestions] = useState<number[]>([])
  const [paper, setPaper] = useState("A4")
  const [include, setInclude] = useState(false)
  const [revision, setRevision] = useState(0)
  const [answers, setAnswers] = useState(false)
  useEffect(() => setQuestions(generate("quarter")), [])
  function refresh(next: Interval) {
    setIntervalKey(next)
    setQuestions(generate(next))
    setAnswers(false)
    setRevision((n) => n + 1)
  }
  function sheet(show: boolean) {
    return (
      <section className="telling-sheet">
        <h2>{show ? m.key : draw ? m.draw : m.read}</h2>
        <div
          className="telling-info"
          style={{ visibility: show ? "hidden" : "visible" }}
        >
          <span>{m.name}</span>
          <span>{m.date}</span>
        </div>
        <ol>
          {questions.map((value, i) => {
            const time = clock(value)
            return (
              <li key={i}>
                <span>{i + 1}.</span>
                <Face time={time} hands={show || !draw} label={m.clock} />
                <strong dir="ltr">{show || draw ? time.text : null}</strong>
              </li>
            )
          })}
        </ol>
      </section>
    )
  }
  const enabled = questions.length > 0
  return (
    <fieldset
      disabled={!enabled}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 items-end gap-3 sm:grid-cols-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.mode}
            <select
              className={selectClass}
              value={draw ? "draw" : "read"}
              onChange={(e) => {
                setDraw(e.target.value === "draw")
                setAnswers(false)
              }}
            >
              <option value="read">{m.read}</option>
              <option value="draw">{m.draw}</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.step}
            <select
              className={selectClass}
              value={interval}
              onChange={(e) => refresh(e.target.value as Interval)}
            >
              {(Object.keys(intervals) as Interval[]).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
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
            onClick={() => refresh(interval)}
          >
            <Shuffle />
            {m.shuffle}
          </Button>
          <Button
            className="h-auto min-h-11 max-w-full whitespace-normal max-sm:grow"
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
      </div>
      {enabled && (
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
            <div className="telling-print" data-size={paper}>
              {sheet(false)}
              {include && sheet(true)}
            </div>,
            document.body
          )}
        </>
      )}
      <div role="status" className="sr-only">
        {enabled && revision > 0 && <span key={revision}>{m.changed}</span>}
      </div>
    </fieldset>
  )
}
