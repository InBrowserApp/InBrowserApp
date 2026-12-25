import { useState, useEffect, useMemo, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import { sequence, fit, perSheet } from "./core/tickets"
import type english from "./messages/en.json"
import "./ticket.css"
export type Messages = typeof english

export default function RaffleTicketGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [values, setValues] = useState({
    title: m.defaultTitle,
    details: "",
    start: "001",
    count: "60",
  })
  const [paper, setPaper] = useState("a4")
  const { title, details, start, count } = values
  const series = sequence(start, count)
  const layout = useMemo(
    () => (ready ? fit(title, details) : undefined),
    [ready, title, details]
  )
  const numbers = series.numbers
  const pages = numbers ? Math.ceil(numbers.length / perSheet) : 0
  const errors = {
    title:
      layout?.error === "required"
        ? m.required
        : layout?.error === "title"
          ? m.long
          : undefined,
    details: layout?.error === "details" ? m.long : undefined,
    start:
      series.error === "range" ? (
        <>
          {m.start} <bdi dir="ltr">≤ {series.maxStart}</bdi>
        </>
      ) : series.error === "startError" ? (
        m.startError
      ) : undefined,
    count: series.error === "countError" ? m.countError : undefined,
  }
  function field(key: keyof typeof values) {
    const numeric = key === "start" || key === "count"
    const error = errors[key]
    return (
      <div className="flex min-w-0 flex-col gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          id={id + key}
          value={values[key]}
          dir={numeric ? "ltr" : "auto"}
          placeholder={key === "details" ? m.example : undefined}
          inputMode={numeric ? "numeric" : "text"}
          autoComplete="off"
          className="h-11 md:text-base"
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "-error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "-error"}
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
  const ticket =
    layout && !layout.error
      ? (number: string) => (
          <div className="raffle-ticket" key={number}>
            <div className="raffle-main">
              <div className="raffle-rule" aria-hidden="true">
                ✦
              </div>
              <bdi style={{ fontSize: layout.titleSize + "cqw" }}>
                {layout.title}
              </bdi>
              {layout.details && (
                <bdi style={{ fontSize: layout.detailSize + "cqw" }}>
                  {layout.details}
                </bdi>
              )}
              <strong dir="ltr">{number}</strong>
            </div>
            <div className="raffle-stub">
              <strong dir="ltr">{number}</strong>
              <span>{m.name}</span>
              <span>{m.contact}</span>
            </div>
          </div>
        )
      : undefined
  const valid = ticket && numbers
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]"
    >
      <div className="grid min-w-0 gap-4">
        {field("title")}
        {field("details")}
        <div className="grid grid-cols-2 gap-3">
          {field("start")}
          {field("count")}
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.paper}
          <select
            className="h-11 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option value="a4">A4</option>
            <option value="letter">US Letter</option>
          </select>
        </label>
      </div>
      <div className="grid min-w-0 gap-3">
        <h2 className="text-sm font-medium">{m.preview}</h2>
        <div className="rounded-lg border bg-muted p-2 sm:p-4">
          {valid ? ticket(numbers[0]!) : <div className="aspect-[180/42]" />}
        </div>
        <dl
          className="flex flex-wrap justify-between gap-3 text-sm"
          aria-live="polite"
        >
          <div>
            <dt className="text-muted-foreground">{m.range}</dt>
            <dd dir="ltr" className="font-medium tabular-nums">
              {numbers
                ? numbers.length === 1
                  ? numbers[0]
                  : numbers[0] + " – " + numbers.at(-1)
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{m.sheets}</dt>
            <dd className="font-medium">
              {pages ? pages.toLocaleString(lang) : "—"}
            </dd>
          </div>
        </dl>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          disabled={!valid}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      {valid &&
        createPortal(
          <div className="raffle-print" data-paper={paper} aria-hidden="true">
            {Array.from({ length: pages }, (_, i) => (
              <div className="raffle-sheet" key={i}>
                {numbers.slice(i * perSheet, (i + 1) * perSheet).map(ticket)}
              </div>
            ))}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
