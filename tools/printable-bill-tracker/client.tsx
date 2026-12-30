import { useState, useEffect, useId, useRef, useMemo } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Printer, BookOpen, Eraser } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
function monthNames(lang: string) {
  const format = new Intl.DateTimeFormat(lang, {
    month: "short",
    calendar: "gregory",
    timeZone: "UTC",
  })
  return Array.from({ length: 12 }, (_, i) =>
    format.format(Date.UTC(2024, i, 1))
  )
}
export default function BillTracker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const months = useMemo(() => monthNames(lang), [lang])
  const [text, setText] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const hint = useId()
  const names = text
    .split("\n")
    .map((s) => s.trim())
    .filter((line) => /[^\s\p{Default_Ignorable_Code_Point}]/u.test(line))
  const error =
    names.length > 12
      ? m.many
      : names.some((n) => /^.{25}/su.test(n))
        ? m.long
        : undefined
  const sheet = !error && (
    <>
      <div className="bill-tracker-heading">
        <h2>{m.title}</h2>
        <div className="bill-tracker-year">{m.year}</div>
      </div>
      <p>{m.legend}</p>
      <div
        className="bill-tracker-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling on phones.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              <th scope="col">{m.bill}</th>
              <th scope="col">{m.day}</th>
              <th scope="col">{m.amount}</th>
              {months.map((month) => (
                <th scope="col" key={month}>
                  {month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 12 }, (_, i) => (
              <tr key={i}>
                <th scope="row">
                  <bdi>{names[i]}</bdi>
                </th>
                <td />
                <td />
                {months.map((month) => (
                  <td key={month} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-center gap-4 md:grid-cols-[2fr_1fr]">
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
            rows={4}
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
        <div className="bill-tracker-preview bill-tracker-sheet">{sheet}</div>
      )}
      {ready &&
        createPortal(
          <div
            className="bill-tracker-print bill-tracker-sheet"
            data-size={paper}
          >
            {error ?? sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
