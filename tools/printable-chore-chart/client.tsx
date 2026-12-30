import { useEffect, useState, useRef } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer, BookOpen, Eraser } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english
const every = [0, 1, 2, 3, 4, 5, 6]
const blank = Array.from({ length: 10 }, () => ({
  chore: "",
  who: "",
  days: every,
}))
type Row = (typeof blank)[number]
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
function tooLong(key: "chore" | "who", value: string) {
  return key === "chore" ? /^.{25}/u.test(value) : /^.{13}/u.test(value)
}
export default function ChoreChart({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rows, setRows] = useState(blank)
  const [paper, setPaper] = useState("A4")
  const [start, setStart] = useState(1)
  const first = useRef<HTMLInputElement>(null)
  const empty = rows.every((r) => !r.chore && !r.who && r.days.length === 7)
  const error = rows.some(
    (r) => tooLong("chore", r.chore) || tooLong("who", r.who)
  )
  function day(i: number, weekday: "short" | "long") {
    return new Date(Date.UTC(2024, 0, 7 + i)).toLocaleDateString(lang, {
      weekday,
      timeZone: "UTC",
    })
  }
  const days = every.map((i) => {
    const id = (start + i) % 7
    return { id, name: day(id, "short"), full: day(id, "long") }
  })
  function edit(i: number, patch: Partial<Row>) {
    setRows(rows.map((row, j) => (j === i ? { ...row, ...patch } : row)))
  }
  function example() {
    setRows([
      { chore: m.daily, who: m.personA, days: every },
      { chore: m.twice, who: m.personB, days: [2, 5] },
      { chore: m.weekly, who: m.personA, days: [6] },
      ...blank.slice(3),
    ])
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.first}
          <select
            className={select}
            value={start}
            onChange={(e) => setStart(Number(e.target.value))}
          >
            {[1, 0, 6].map((i) => (
              <option key={i} value={i}>
                {day(i, "long")}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.paper}
          <select
            className={select}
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
            if (empty) example()
            else setRows(blank)
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
        <Button
          className={action}
          disabled={error}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <p
        className={
          error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
        }
        role={error ? "alert" : undefined}
      >
        {error ? m.limits : m.hint}
      </p>
      <div className="grid min-w-0 divide-y rounded-xl border bg-card">
        <div
          aria-hidden="true"
          className="chore-grid hidden rounded-t-xl bg-muted p-3 text-sm font-medium md:grid"
        >
          <span>{m.chore}</span>
          <span>{m.who}</span>
          {days.map((d) => (
            <span key={d.id} className="text-center">
              {d.name}
            </span>
          ))}
        </div>
        {rows.map((row, i) => {
          const label = m.row.replace("{n}", (i + 1).toLocaleString(lang))
          return (
            <fieldset
              key={i}
              className="chore-grid grid min-w-0 items-center gap-y-2 p-3 md:py-1.5"
            >
              <legend className="sr-only">{label}</legend>
              {(["chore", "who"] as const).map((key) => (
                <label key={key} className="grid min-w-0 gap-1 text-sm">
                  <span className="md:sr-only">{m[key]}</span>
                  <Input
                    ref={key === "chore" && i === 0 ? first : undefined}
                    className="h-11 min-w-0 md:text-base"
                    dir="auto"
                    value={row[key]}
                    autoComplete="off"
                    aria-invalid={tooLong(key, row[key])}
                    onChange={(e) => edit(i, { [key]: e.target.value })}
                  />
                </label>
              ))}
              <div className="col-span-2 grid grid-cols-7 md:contents">
                {days.map((d) => {
                  const due = row.days.includes(d.id)
                  return (
                    <button
                      key={d.id}
                      type="button"
                      aria-label={(row.chore || label) + " · " + d.full}
                      aria-pressed={due}
                      className="grid min-h-11 cursor-pointer place-items-center gap-1 rounded-md py-1 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={() =>
                        edit(i, {
                          days: due
                            ? row.days.filter((n) => n !== d.id)
                            : [...row.days, d.id],
                        })
                      }
                    >
                      <span className="text-xs md:hidden">{d.name}</span>
                      <span
                        aria-hidden="true"
                        className={
                          due
                            ? "size-5 rounded border border-foreground/70"
                            : "text-muted-foreground"
                        }
                      >
                        {due ? "" : "—"}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )
        })}
      </div>
      {ready &&
        createPortal(
          <div className="chore-print" data-size={paper}>
            {error ? (
              m.limits
            ) : (
              <>
                <header>
                  <h1>{m.title}</h1>
                  <span>{m.week}</span>
                </header>
                <table>
                  <thead>
                    <tr>
                      <th>{m.chore}</th>
                      <th>{m.who}</th>
                      {days.map((d) => (
                        <th key={d.id}>{d.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={i}>
                        <th scope="row">
                          <bdi>{r.chore}</bdi>
                        </th>
                        <td>
                          <bdi>{r.who}</bdi>
                        </td>
                        {days.map((d) => (
                          <td key={d.id}>
                            {r.days.includes(d.id) ? <span /> : "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
