import { useState, useEffect, useId, useRef } from "react"
import {
  toLocalISODate,
  MIN_ISO_DATE,
  MAX_ISO_DATE,
} from "@workspace/calendar-date"
import Report from "./report"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, type Cycle, type Entry } from "./core/cycle"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const field = "grid min-w-0 gap-1.5 text-sm font-medium"
const input =
  "h-11 min-w-0 max-w-full font-normal tabular-nums dark:scheme-dark md:text-base"
const issue = "text-sm text-destructive"
function month() {
  const now = new Date()
  return {
    start: toLocalISODate(new Date(now.getFullYear(), now.getMonth(), 1)),
    end: toLocalISODate(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
  }
}
const initial: Cycle = {
  opening: "",
  apr: "18",
  basis: 365,
  start: "",
  end: "",
  entries: [],
}
const example: Cycle = {
  ...initial,
  opening: "1000",
  start: "2026-04-01",
  end: "2026-04-30",
  entries: [
    { date: "2026-04-11", kind: "payment", amount: "400" },
    { date: "2026-04-21", kind: "purchase", amount: "150" },
  ],
}
const pair =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.25rem),1fr))] gap-3"
export default function CreditCardInterestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [cycle, setCycle] = useState(initial)
  const [defaults, setDefaults] = useState(initial)
  useEffect(() => {
    const current = { ...initial, ...month() }
    setCycle(current)
    setDefaults(current)
  }, [])
  const { errors, result } = calculate(cycle, lang)
  const clear =
    cycle.entries.length > 0 ||
    cycle.opening !== "" ||
    cycle.apr !== defaults.apr ||
    cycle.basis !== defaults.basis ||
    cycle.start !== defaults.start ||
    cycle.end !== defaults.end
  function patch(update: Partial<Cycle>) {
    setCycle({ ...cycle, ...update })
  }
  function edit(i: number, update: Partial<Entry>) {
    patch({
      entries: cycle.entries.map((e, j) => (j === i ? { ...e, ...update } : e)),
    })
  }
  function focus(i: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + "entry" + i)?.focus()
    )
  }
  function decimal(
    key: string,
    label: string,
    value: string,
    change: (v: string) => void,
    error?: string
  ) {
    return (
      <div className={field}>
        <label htmlFor={id + key}>{label}</label>
        <Input
          ref={key === "opening" ? first : undefined}
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          required
          placeholder={placeholder}
          autoComplete="off"
          value={value}
          onChange={(e) => change(e.target.value)}
          className={input}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p id={id + key + "error"} role="alert" className={issue}>
            {error}
          </p>
        )}
      </div>
    )
  }
  const number = new Intl.NumberFormat(lang).format
  const placeholder = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
  }).format(0)
  const range = defaults !== initial && errors.range
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.cycle}</h2>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setCycle(clear ? defaults : example)
              first.current?.focus()
            }}
          >
            {clear ? <Eraser /> : <BookOpen />}
            {clear ? m.clear : m.example}
          </Button>
        </div>
        {decimal(
          "opening",
          m.opening,
          cycle.opening,
          (v) => patch({ opening: v }),
          errors.opening ? m.openingError : undefined
        )}
        <div className={pair + " items-start"}>
          {decimal(
            "apr",
            m.apr,
            cycle.apr,
            (v) => patch({ apr: v }),
            errors.apr ? m.rateError : undefined
          )}
          <label className={field}>
            {m.basis}
            <select
              className={
                input +
                " w-full rounded-md border border-input bg-background px-3"
              }
              value={cycle.basis}
              onChange={(e) =>
                patch({ basis: Number(e.target.value) as Cycle["basis"] })
              }
            >
              {[365, 360].map((n) => (
                <option key={n} value={n}>
                  {number(n)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={pair}>
          {(["start", "end"] as const).map((k) => (
            <label className={field + " row-span-2 grid-rows-subgrid"} key={k}>
              {m[k]}
              <Input
                className={input}
                type="date"
                min={MIN_ISO_DATE}
                max={MAX_ISO_DATE}
                value={cycle[k]}
                onChange={(e) => patch({ [k]: e.target.value })}
                aria-invalid={range}
                aria-describedby={range ? id + "range" : undefined}
              />
            </label>
          ))}
        </div>
        {range && (
          <p className={issue} id={id + "range"} role="alert">
            {m.rangeError}
          </p>
        )}
        <h2 className="border-t pt-4 font-medium">{m.transactions}</h2>
        {cycle.entries.map((entry, i) => {
          const name = m[entry.kind] + " " + number(i + 1)
          const invalidDate = !range && errors.entries[i]!.date
          const invalidAmount = errors.entries[i]!.amount
          return (
            <fieldset key={i} className="min-w-0">
              <legend className="sr-only">{name}</legend>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{name}</span>
                <Button
                  variant="ghost"
                  className="size-11"
                  aria-label={m.remove + " " + name}
                  onClick={() => {
                    patch({ entries: cycle.entries.filter((_, j) => i !== j) })
                    focus(Math.min(i, cycle.entries.length - 2))
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
              <div className={pair + " items-start"}>
                <div className={field}>
                  <label htmlFor={id + "date" + i}>{m.date}</label>
                  <Input
                    id={id + "date" + i}
                    className={input}
                    type="date"
                    value={entry.date}
                    min={cycle.start}
                    max={cycle.end}
                    onChange={(e) => edit(i, { date: e.target.value })}
                    aria-invalid={invalidDate}
                    aria-describedby={invalidDate ? id + "bad" + i : undefined}
                  />
                  {invalidDate && (
                    <p role="alert" id={id + "bad" + i} className={issue}>
                      {m.dateError}
                    </p>
                  )}
                </div>
                {decimal(
                  "entry" + i,
                  m.amount,
                  entry.amount,
                  (v) => edit(i, { amount: v }),
                  invalidAmount ? m.amountError : undefined
                )}
              </div>
            </fieldset>
          )
        })}
        <div className="flex flex-wrap gap-2">
          {(["payment", "purchase"] as const).map((kind) => (
            <Button
              key={kind}
              id={kind === "payment" ? id + "entry-1" : undefined}
              className={action + " grow"}
              variant="outline"
              onClick={() => {
                patch({
                  entries: [
                    ...cycle.entries,
                    {
                      kind,
                      date: cycle.entries.at(-1)?.date ?? cycle.start,
                      amount: "",
                    },
                  ],
                })
                focus(cycle.entries.length)
              }}
            >
              <Plus />
              {kind === "payment" ? m.addPayment : m.addPurchase}
            </Button>
          ))}
        </div>
      </section>
      <section className={panel}>
        <Report lang={lang} m={m} cycle={cycle} result={result} />
      </section>
    </div>
  )
}
