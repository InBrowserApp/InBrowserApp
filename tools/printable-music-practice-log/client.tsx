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

const days = Array.from({ length: 7 }, (_, i) => Date.UTC(2024, 0, 1 + i))
export default function MusicPracticeLog({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [first, setFirst] = useState(0)
  // 1 January 2024 was a Monday. UTC keeps the same weekday during SSR.
  const day = (weekday: "short" | "long") =>
    new Intl.DateTimeFormat(lang, { weekday, timeZone: "UTC" }).format
  const short = day("short")
  const long = day("long")
  const week = [...days.slice(first), ...days.slice(0, first)]
  const [text, setText] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const hint = useId()
  const names = text
    .replace(/\p{Bidi_Control}/gu, "")
    .split("\n")
    .map((s) => s.trim())
    .filter((line) => /[^\s\p{Default_Ignorable_Code_Point}]/u.test(line))
  const error =
    names.length > 6
      ? m.many
      : names.some((n) => /^.{29}/su.test(n))
        ? m.long
        : undefined
  const sheet = !error && (
    <>
      <div className="music-practice-heading">
        <h2>{m.title}</h2>
        <p>{m.minutes}</p>
      </div>
      <div className="music-practice-info">
        <div>{m.name}</div>
        <div>{m.instrument}</div>
        <div>{m.week}</div>
        <div className="col-span-full">{m.goal}</div>
      </div>
      <div
        className="music-practice-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling on phones.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              <th scope="col">{m.item}</th>
              <th scope="col">{m.tempo}</th>
              {week.map((date) => {
                return (
                  <th scope="col" key={date} aria-label={long(date)}>
                    {short(date)}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }, (_, i) => (
              <tr key={i}>
                <th scope="row">
                  <bdi>
                    {names[i]?.replace(
                      /\p{Nd}+ *[–—-] *\p{Nd}+/gu,
                      "\u2066$&\u2069"
                    )}
                  </bdi>
                </th>
                <td />
                {days.map((d) => (
                  <td key={d} />
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={2}>
                {m.total}
              </th>
              {days.map((d) => (
                <td key={d} />
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      {[m.progress, m.next].map((title) => (
        <div className="music-practice-notes" key={title}>
          <strong>{title}</strong>
          <div />
          <div />
        </div>
      ))}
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
              {m.items}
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
              {m.start}
              <select
                className={select}
                value={first}
                onChange={(e) => setFirst(Number(e.target.value))}
              >
                {days.map((d, i) => (
                  <option value={i} key={d}>
                    {long(d)}
                  </option>
                ))}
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
        <div className="music-practice-preview music-practice-sheet">
          {sheet}
        </div>
      )}
      {ready &&
        createPortal(
          <div
            className="music-practice-print music-practice-sheet"
            data-size={paper}
          >
            {error ?? sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
