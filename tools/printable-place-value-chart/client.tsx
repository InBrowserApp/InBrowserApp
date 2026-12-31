import { Fragment, useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import { chart, wholePlaces, decimalPlaces } from "./core/places"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const select =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function PlaceValueChart({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [whole, setWhole] = useState(3)
  const [fraction, setFraction] = useState(0)
  const [paper, setPaper] = useState("A4")
  const [value, setValue] = useState("")
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { columns, mark, error, example } = chart(value, whole, fraction, lang)
  const message = m[error ?? "hint"].replace("{mark}", mark)
  function toggle() {
    if (value) setValue("")
    else {
      setWhole(Math.max(whole, 3))
      setFraction(Math.max(fraction, 2))
      setValue(example)
    }
    first.current?.focus()
  }
  const table = (
    <table dir="ltr" className="place-table" aria-label={m.title}>
      <thead>
        <tr>
          {columns.map(({ key, label }, i) => (
            <Fragment key={key}>
              {i === whole && (
                <th scope="col" className="place-mark" aria-label={m.separator}>
                  {mark}
                </th>
              )}
              <th scope="col">
                <span dir="auto">{m[key]}</span>
                <bdi dir="ltr">{label}</bdi>
              </th>
            </Fragment>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 6 }, (_, row) => (
          <tr key={row}>
            {columns.map(({ key, digit }, i) => (
              <Fragment key={key}>
                {i === whole && <td className="place-mark">{mark}</td>}
                <td>{row === 0 ? digit : ""}</td>
              </Fragment>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className={label}>
          {m.largest}
          <select
            className={select}
            value={whole}
            onChange={(e) => setWhole(Number(e.target.value))}
          >
            {wholePlaces
              .slice(0, -1)
              .reverse()
              .map((k, i) => (
                <option key={k} value={i + 2}>
                  {m[k]}
                </option>
              ))}
          </select>
        </label>
        <label className={label}>
          {m.smallest}
          <select
            className={select}
            value={fraction}
            onChange={(e) => setFraction(Number(e.target.value))}
          >
            {(["ones", ...decimalPlaces] as const).map((k, i) => (
              <option key={k} value={i}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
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
          className={action}
          disabled={!!error}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div className="grid min-w-0 gap-1.5">
        <div className="flex flex-wrap items-end gap-2">
          <label className={label + " flex-[1_1_12rem]"}>
            {m.number}
            <Input
              ref={first}
              className="h-11 min-w-0 md:text-base"
              autoComplete="off"
              dir="ltr"
              inputMode="decimal"
              value={value}
              aria-invalid={!!error}
              aria-describedby={id}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
          <Button className={action} variant="outline" onClick={toggle}>
            {value ? <Eraser /> : <BookOpen />}
            {value ? m.clear : m.example}
          </Button>
        </div>
        <p
          id={id}
          role={error ? "alert" : undefined}
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {message}
        </p>
      </div>
      <div
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll wide charts.
        tabIndex={0}
        className="min-w-0 overflow-auto rounded-xl border focus-visible:ring-2"
      >
        {table}
      </div>
      {ready &&
        createPortal(
          <div className="place-print" data-size={paper}>
            {error ? (
              message
            ) : (
              <>
                <header>
                  <h1>{m.title}</h1>
                  <span>{m.name}</span>
                </header>
                {table}
              </>
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
