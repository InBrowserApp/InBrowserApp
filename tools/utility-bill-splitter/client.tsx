import { useState, useEffect, useId, useRef } from "react"
import {
  toLocalISODate,
  MIN_ISO_DATE,
  MAX_ISO_DATE,
} from "@workspace/calendar-date"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  dateError,
  readAmount,
  split,
  type Stay,
  type Period,
} from "./core/split"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank: Stay = { name: "" }
const initial = [blank, blank]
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
export default function UtilityBillSplitter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const total = useRef<HTMLInputElement>(null)
  const [raw, setRaw] = useState("")
  const [bill, setBill] = useState<Period>({ start: "", end: "" })
  const [people, setPeople] = useState(initial)
  const [defaults, setDefaults] = useState<Period>()
  useEffect(() => {
    const start = month()
    setBill(start)
    setDefaults(start)
  }, [])
  const cents = readAmount(raw, lang)
  const invalid = !!raw.trim() && !cents
  const error = defaults && dateError(bill)
  const stays = people.map((p) => ({ ...bill, ...p }))
  const errors = stays.map((s) => defaults && !error && dateError(s, bill))
  const result =
    cents && defaults && !error && !errors.some(Boolean)
      ? split(cents, bill, stays)
      : null
  const number = new Intl.NumberFormat(lang).format
  const person = (i: number) => m.person.replace("{n}", number(i + 1))
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: bigint) => money.format(Number(n) / 100)
  function update(i: number, patch: Partial<Stay>) {
    setPeople(people.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  }
  function dates(period: Period, i?: number) {
    const global = i === undefined
    const problem = global ? error : errors[i]
    const key = id + (global ? "period" : i)
    return (
      <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,9.25rem),1fr))] gap-3">
        {(["start", "end"] as const).map((k) => (
          <label key={k} className={field + " row-span-2 grid-rows-subgrid"}>
            {global ? m[k] : k === "start" ? m.from : m.through}
            <Input
              type="date"
              min={global ? MIN_ISO_DATE : bill.start}
              max={global ? MAX_ISO_DATE : bill.end}
              value={period[k]}
              className={input}
              aria-invalid={!!problem}
              aria-describedby={problem ? key : undefined}
              onChange={(e) => {
                const value = e.target.value
                if (global) setBill({ ...bill, [k]: value })
                else update(i, { [k]: value })
              }}
            />
          </label>
        ))}
        {problem && (
          <p className={issue + " col-span-full"} role="alert" id={key}>
            {m[problem]}
          </p>
        )}
      </div>
    )
  }
  const rows = result
    ? stays.map((s, i) => ({
        name: /[^\s\u2800\p{Default_Ignorable_Code_Point}]/u.test(s.name)
          ? s.name.trim()
          : person(i),
        days: result.counts[i]!,
        amount: result.shares[i]!,
        dates: s.start + " – " + s.end,
      }))
    : []
  if (result?.vacant)
    rows.push({
      name: m.gap,
      days: result.vacant,
      amount: result.shares.at(-1)!,
      dates: "",
    })
  const copy =
    result && cents
      ? [
          m.total + " · " + format(cents),
          bill.start + " – " + bill.end,
          m.hint,
          ...rows.map((r) =>
            [r.name, r.dates, m.days + " · " + number(r.days), format(r.amount)]
              .filter(Boolean)
              .join(" | ")
          ),
        ].join("\n")
      : ""
  function focus(i: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + "person" + i)?.focus()
    )
  }
  const clear = !!raw || people !== initial || (!!defaults && bill !== defaults)
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {m.total}
            </label>
            <Button
              className={action}
              variant="ghost"
              onClick={() => {
                setRaw(clear ? "" : "120")
                setPeople(
                  clear
                    ? initial
                    : [{ name: "Alex" }, { name: "Sam", start: "2026-04-16" }]
                )
                setBill(
                  clear ? defaults! : { start: "2026-04-01", end: "2026-04-30" }
                )
                total.current?.focus()
              }}
            >
              {clear ? <Eraser /> : <BookOpen />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
          <Input
            ref={total}
            id={id}
            inputMode="decimal"
            dir="ltr"
            className={input}
            value={raw}
            placeholder="120"
            autoComplete="off"
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "money" : undefined}
            onChange={(e) => setRaw(e.target.value)}
          />
          {invalid && (
            <p className={issue} role="alert" id={id + "money"}>
              {m.moneyError}
            </p>
          )}
        </div>
        {dates(bill)}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <h2 className="font-medium">{m.people}</h2>
        {stays.map((s, i) => (
          <fieldset
            className="grid min-w-0 grid-cols-1 gap-3 border-t pt-3"
            key={i}
          >
            <legend className="sr-only">{person(i)}</legend>
            <div className="flex items-end gap-2">
              <label className={field + " grow"}>
                {m.name}
                <Input
                  id={id + "person" + i}
                  placeholder={person(i)}
                  autoComplete="off"
                  dir="auto"
                  value={s.name}
                  maxLength={64}
                  className={input}
                  onChange={(e) => update(i, { name: e.target.value })}
                />
              </label>
              {people.length > 2 && (
                <Button
                  variant="outline"
                  size="icon"
                  className="size-11"
                  aria-label={m.remove + " · " + person(i)}
                  onClick={() => {
                    setPeople(people.filter((_, j) => j !== i))
                    focus(Math.min(i, people.length - 2))
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
            {dates(s, i)}
          </fieldset>
        ))}
        <Button
          variant="outline"
          disabled={people.length >= 20}
          className={action}
          onClick={() => {
            setPeople([...people, blank])
            focus(people.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </section>
      <section className={panel}>
        <h2 className="font-medium">{m.results}</h2>
        <div role="status" className="grid min-w-0 grid-cols-1 gap-4">
          {result && cents ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span>
                  {m.days} · {number(result.days)}
                </span>
                <bdi className="text-2xl font-semibold tabular-nums">
                  {format(cents)}
                </bdi>
              </div>
              {rows.map((r, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                >
                  <div className="grid min-w-0 gap-1">
                    <bdi className="font-medium">{r.name}</bdi>
                    <span className="text-sm text-muted-foreground">
                      {m.days} · {number(r.days)}
                    </span>
                  </div>
                  <bdi className="text-xl font-semibold tabular-nums">
                    {format(r.amount)}
                  </bdi>
                </div>
              ))}
              {result.vacant > 0 && (
                <p className="text-sm text-muted-foreground">{m.gapHint}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {copy && (
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
