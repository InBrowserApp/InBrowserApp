import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Printer, BookOpen, Eraser, Undo2 } from "@workspace/ui/icons"
import { days, linesPerMonth, parseMonth } from "./core/birthdays"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english
const blank = days.map(() => "")
const action =
  "h-auto min-h-11 min-w-0 self-stretch sm:self-end max-w-full whitespace-normal"

export default function BirthdayCalendar({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [values, setValues] = useState(blank)
  const [cleared, setCleared] = useState<string[]>()
  const [paper, setPaper] = useState("A4")
  const months = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(lang, {
      month: "long",
      calendar: "gregory",
      timeZone: "UTC",
    })
    return days.map((_, i) => fmt.format(Date.UTC(2024, i, 1)))
  }, [lang])
  const lists = days.map((last, i) => parseMonth(values[i]!, last))
  const invalid = lists.findIndex((list) => list.issue)
  const empty = values.every((v) => !v.trim())
  function focus(i: number) {
    document.getElementById(id + i)?.focus()
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-[minmax(10rem,1fr)_minmax(0,auto)_minmax(0,auto)]">
        <label className="col-span-2 grid min-w-0 gap-2 text-sm font-medium sm:col-span-1 sm:max-w-64">
          {m.paper}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <Button
          variant="outline"
          className={action}
          onClick={() => {
            setCleared(empty ? undefined : values)
            setValues(
              empty
                ? [m.second + "\n" + m.sample, m.leap, ...blank.slice(2)]
                : blank
            )
            focus(0)
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
        <Button
          disabled={invalid !== -1}
          className={action}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {cleared && (
        <Button
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => {
            setValues(cleared)
            setCleared(undefined)
            focus(0)
          }}
        >
          <Undo2 />
          {m.undo}
        </Button>
      )}
      {invalid === -1 ? (
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      ) : (
        <button
          type="button"
          className="min-h-9 w-fit cursor-pointer text-start text-sm text-destructive underline"
          onClick={() => focus(invalid)}
        >
          {months[invalid]} · {m.fix}
        </button>
      )}
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {months.map((month, i) => {
          const issue = lists[i]!.issue
          const name = id + i
          return (
            <div key={i} className="grid min-w-0 gap-2">
              <label htmlFor={name} className="font-medium">
                {month}
              </label>
              <Textarea
                id={name}
                autoComplete="off"
                spellCheck={false}
                placeholder={i === 0 ? m.sample : undefined}
                value={values[i]}
                className="min-h-28 resize-y leading-6 md:text-base"
                aria-invalid={!!issue}
                aria-describedby={issue ? name + "error" : undefined}
                onChange={(e) => {
                  setCleared(undefined)
                  setValues(
                    values.map((v, j) => (i === j ? e.target.value : v))
                  )
                }}
              />
              {issue && (
                <p
                  id={name + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m.line.replace("{n}", issue.line.toLocaleString(lang))} ·{" "}
                  {m[issue.reason]}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {ready &&
        createPortal(
          <div className="birthday-print" data-size={paper}>
            {invalid === -1 ? (
              <>
                <h1>{m.title}</h1>
                <div>
                  {months.map((month, i) => (
                    <section key={i}>
                      <h2>{month}</h2>
                      {Array.from({ length: linesPerMonth }, (_, j) => {
                        const entry = lists[i]!.entries[j]
                        return (
                          <div key={j}>
                            <strong>{entry?.day.toLocaleString(lang)}</strong>
                            <bdi>{entry?.name}</bdi>
                          </div>
                        )
                      })}
                    </section>
                  ))}
                </div>
              </>
            ) : (
              m.fix
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
