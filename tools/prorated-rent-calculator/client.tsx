import { useEffect, useId, useRef, useState } from "react"
import {
  toLocalISODate,
  parseISODateInput,
  MAX_ISO_DATE,
  MIN_ISO_DATE,
} from "@workspace/calendar-date"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { readRent, period, amounts, modes, type Mode } from "./core/rent"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function ProratedRentCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [mode, setMode] = useState<Mode>("in")
  const [rent, setRent] = useState("")
  const [first, setFirst] = useState("")
  const [last, setLast] = useState("")
  useEffect(() => setFirst(toLocalISODate(new Date())), [])
  const cents = readRent(rent, lang)
  const invalid = Number.isNaN(cents)
  const range = period(mode, mode === "out" ? last : first, last)
  const orderError = range === "dates"
  const money = (value: number, digits = 2) =>
    value.toLocaleString(lang, {
      minimumFractionDigits: 2,
      maximumFractionDigits: digits,
    })
  const date = (iso: string) =>
    parseISODateInput(iso)!.toLocaleDateString(lang, {
      timeZone: "UTC",
      dateStyle: "medium",
      calendar: "gregory",
    })
  const span = range && !orderError ? range : null
  const rows =
    span && cents
      ? amounts(cents, span.days, span.total).map(({ key, rate, amount }) => ({
          key,
          rate: money(rate, 4),
          amount: money(amount),
        }))
      : null
  const full = span && span.total === span.days
  const label = span
    ? m.days
        .replace("{days}", span.days.toLocaleString(lang))
        .replace("{total}", span.total.toLocaleString(lang))
    : ""
  const dates = span ? date(span.first) + " – " + date(span.last) : ""
  const copy =
    rows && cents
      ? [
          m.rent + " — " + money(cents / 100),
          dates,
          label,
          ...(full
            ? [m.full, m.amount + " — " + money(cents / 100)]
            : rows.map(
                (row) =>
                  m[row.key] +
                  " · " +
                  m.rate +
                  " " +
                  row.rate +
                  " · " +
                  m.amount +
                  " " +
                  row.amount
              )),
          m.note,
        ].join("\n")
      : ""
  function field(isLast: boolean) {
    const key = isLast ? "last" : "first"
    return (
      <div className="grid min-w-0 gap-2">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <Input
          type="date"
          id={id + key}
          min={MIN_ISO_DATE}
          max={MAX_ISO_DATE}
          className="h-11 max-w-full min-w-0 tabular-nums dark:scheme-dark"
          value={isLast ? last : first}
          aria-invalid={isLast && orderError}
          aria-describedby={isLast && orderError ? id + "dates" : undefined}
          onChange={(e) =>
            isLast ? setLast(e.target.value) : setFirst(e.target.value)
          }
        />
      </div>
    )
  }
  const clear = !!rent
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="font-medium">
              {m.rent}
            </label>
            <Button
              variant="ghost"
              className={button}
              onClick={() => {
                setRent(
                  clear
                    ? ""
                    : (1200).toLocaleString(lang, { useGrouping: false })
                )
                setFirst(clear ? toLocalISODate(new Date()) : "2026-11-10")
                setLast("")
                setMode("in")
                input.current?.focus()
              }}
            >
              {clear ? <Eraser /> : <BookOpen />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
          <Input
            ref={input}
            id={id}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            placeholder="1200"
            className="h-11 tabular-nums md:text-base"
            value={rent}
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "rent" : undefined}
            onChange={(e) =>
              setRent(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
            }
          />
          {invalid && (
            <p
              id={id + "rent"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-1 rounded-xl bg-muted p-1 [&>button]:grow">
          {modes.map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "ghost"}
              className={button}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div
          className={
            "grid min-w-0 gap-3 " + (mode === "range" ? "sm:grid-cols-2" : "")
          }
        >
          {mode !== "out" && field(false)}
          {mode !== "in" && field(true)}
        </div>
        {orderError && (
          <p
            className="text-sm text-destructive"
            id={id + "dates"}
            role="alert"
          >
            {m.dates}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.inclusive}</p>
      </section>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            className={button}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4 tabular-nums">
          {rows ? (
            <>
              <div className="grid gap-1 rounded-lg bg-muted p-3">
                <span className="font-medium">{dates}</span>
                <span className="text-sm text-muted-foreground">{label}</span>
              </div>
              {full ? (
                <>
                  <p>{m.full}</p>
                  <bdi dir="ltr" className="text-2xl font-semibold">
                    {rows[0]!.amount}
                  </bdi>
                </>
              ) : (
                <div className="grid gap-3">
                  <div className="flex justify-between gap-3 text-sm text-muted-foreground">
                    <span>{m.method}</span>
                    <span>{m.amount}</span>
                  </div>
                  {rows.map((row) => (
                    <div
                      key={row.key}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-3"
                    >
                      <div>
                        <p className="font-medium">{m[row.key]}</p>
                        <p className="text-sm text-muted-foreground">
                          {m.rate} <bdi dir="ltr">{row.rate}</bdi>
                        </p>
                      </div>
                      <bdi dir="ltr" className="text-xl font-semibold">
                        {row.amount}
                      </bdi>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
              {m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
