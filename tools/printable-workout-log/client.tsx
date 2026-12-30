import { useState, useEffect, useId, useRef } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Printer, BookOpen, Eraser } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const sets = [1, 2, 3, 4, 5]
export default function WorkoutLog({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [unit, setUnit] = useState("kg")
  const [text, setText] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const hint = useId()
  const names = text
    .split("\n")
    .map((s) => s.trim())
    .filter((line) => /[^\s\p{Default_Ignorable_Code_Point}]/u.test(line))
  const error =
    names.length > 10
      ? m.many
      : names.some((n) => /^.{29}/su.test(n))
        ? m.long
        : undefined
  const sheet = !error && (
    <>
      <div className="workout-log-heading">
        <h2>{m.title}</h2>
        <p>{m.legend.replace("{unit}", unit)}</p>
      </div>
      <div className="workout-log-info">
        <div>{m.date}</div>
        <div>{m.session}</div>
      </div>
      <div
        className="workout-log-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling on phones.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              <th scope="col">{m.exercise}</th>
              {sets.map((n) => (
                <th scope="col" key={n}>
                  {m.set.replace("{n}", String(n))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }, (_, i) => (
              <tr key={i}>
                <th scope="row">
                  <bdi>{names[i]}</bdi>
                </th>
                {sets.map((n) => (
                  <td key={n} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="workout-log-notes">
        <strong>{m.notes}</strong>
        <div />
        <div />
        <div />
      </div>
    </>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-end gap-4 md:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <label htmlFor={hint + "names"} className="text-sm font-medium">
              {m.names}
            </label>
            <Button
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setText(names.length ? "" : m.sample)
                input.current?.focus()
              }}
            >
              {names.length ? <Eraser /> : <BookOpen />}
              {names.length ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            id={hint + "names"}
            ref={input}
            dir="auto"
            rows={3}
            className="field-sizing-fixed min-h-24 md:text-base"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={hint}
          />
          <p
            id={hint}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={error ? "alert" : undefined}
          >
            {error ?? m.hint}
          </p>
        </div>
        <div className="grid min-w-0 gap-4">
          <div className="grid grid-cols-2 items-end gap-3">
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
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.unit}
              <select
                dir="ltr"
                className={select}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option>kg</option>
                <option>lb</option>
              </select>
            </label>
          </div>
          <Button
            className="h-auto min-h-11 max-w-full whitespace-normal"
            disabled={!!error}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
      </div>
      {sheet && (
        <div className="workout-log-preview workout-log-sheet">{sheet}</div>
      )}
      {ready &&
        createPortal(
          <div
            className="workout-log-print workout-log-sheet"
            data-size={paper}
          >
            {error ?? sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
