import { useId, useState, useEffect } from "react"
import { PrintChart } from "./print-chart"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Eraser,
  Lock,
  LockOpen,
  Printer,
  Shuffle,
} from "@workspace/ui/icons"
import { readNames, shuffle } from "./core/desk"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const example =
  "Alex\nMina\nLuca\nSam\nJin\nPriya\nAri\nNoah\nElena\nMaya\nBen\nNora\nKim\nOmar\nIris\nLeo\nAna\nMax"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function ClassroomSeatingChartMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [roster, setRoster] = useState("")
  const [rows, setRows] = useState(5)
  const [columns, setColumns] = useState(6)
  const [paper, setPaper] = useState("A4")
  const names = readNames(roster)
  const size = rows * columns
  const long = names.findIndex((n) => Array.from(n).length > 16)
  const error = names.length > size ? m.overflow : long >= 0 ? m.long : null
  const number = new Intl.NumberFormat(lang).format
  const [notice, announce] = useState("")
  const [plan, setPlan] = useState<string[]>()
  const [locks, setLocks] = useState(new Set<number>())
  const [selected, select] = useState<number>()
  const seats = plan ?? Array.from({ length: size }, (_, i) => names[i] ?? "")
  function reset() {
    announce("")
    setPlan(undefined)
    setLocks(new Set())
    select(undefined)
  }
  function pick(i: number) {
    if (i === selected) select(undefined)
    else if (selected === undefined || locks.has(selected) || locks.has(i))
      select(i)
    else {
      const next = seats.slice()
      next[i] = seats[selected]!
      next[selected] = seats[i]!
      announce(
        [selected, i]
          .map((j) => label(j) + " · " + (next[j] || m.empty))
          .join(", ")
      )
      setPlan(next)
      select(undefined)
    }
  }
  function toggle(i: number) {
    const next = new Set(locks)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    announce(label(i) + " · " + (next.has(i) ? m.locked : m.unlocked))
    document.getElementById(id + i)?.focus()
    setLocks(next)
    select(undefined)
  }
  function dimension(
    key: "rows" | "columns",
    value: number,
    change: (n: number) => void
  ) {
    return (
      <label className="grid min-w-0 gap-2 text-sm font-medium">
        {m[key]}
        <select
          value={value}
          className={selectClass}
          onChange={(e) => {
            change(Number(e.target.value))
            reset()
          }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i} value={i + 1}>
              {number(i + 1)}
            </option>
          ))}
        </select>
      </label>
    )
  }
  const label = (i: number) => m.seat.replace("{n}", number(i + 1))
  const grid = { gridTemplateColumns: "repeat(" + columns + ",minmax(0,1fr))" }
  const fontSize = columns <= 5 && rows <= 6 ? "12pt" : "10pt"
  const RosterIcon = names.length ? Eraser : BookOpen
  const canShuffle = new Set(seats.filter((_, i) => !locks.has(i))).size > 1
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 md:grid-cols-2 md:gap-7"
      >
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <label className="text-sm font-medium" htmlFor={id}>
              {m.names}
            </label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-9 max-w-full whitespace-normal"
              onClick={() => {
                setRoster(names.length ? "" : example)
                if (!names.length) {
                  setRows(4)
                  setColumns(5)
                }
                reset()
                document.getElementById(id)?.focus()
              }}
            >
              <RosterIcon />
              {names.length ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            id={id}
            dir="auto"
            rows={4}
            className="field-sizing-fixed resize-y md:text-base"
            spellCheck={false}
            autoComplete="off"
            placeholder={example.split("\n").slice(0, 4).join("\n")}
            value={roster}
            aria-invalid={!!error}
            aria-describedby={id + "hint"}
            onChange={(e) => {
              setRoster(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
              reset()
            }}
          />
          <div
            id={id + "hint"}
            className="grid gap-1 text-sm text-muted-foreground"
          >
            {m.hint}
            {error && (
              <p role="alert" className="text-destructive">
                {error === m.long ? error + " #" + number(long + 1) : error}
              </p>
            )}
          </div>
        </div>
        <div className="grid min-w-0 content-center gap-4">
          <div className="grid grid-cols-2 items-end gap-3">
            {dimension("rows", rows, setRows)}
            {dimension("columns", columns, setColumns)}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-sm">
              {m.count
                .replace("{names}", number(names.length))
                .replace("{seats}", number(size))}
            </p>
            <Button
              className={action}
              disabled={!!error || !canShuffle}
              onClick={() => {
                const next = shuffle(seats, locks)
                const first = next.findIndex((name, i) => name !== seats[i])
                announce(
                  m.shuffled +
                    " · " +
                    label(first) +
                    " · " +
                    (next[first] || m.empty)
                )
                setPlan(next)
                select(undefined)
              }}
            >
              <Shuffle />
              {m.shuffle}
            </Button>
          </div>
        </div>
      </fieldset>
      <p className="sr-only" role="status">
        {notice}
      </p>
      {ready && (
        <PrintChart
          {...{ error, paper, grid, seats, fontSize, number, front: m.front }}
        />
      )}
      {!error && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="max-w-lg text-sm text-muted-foreground">{m.help}</p>
            <Button
              className={action}
              variant="outline"
              disabled={selected === undefined}
              onClick={() => toggle(selected!)}
            >
              {selected !== undefined && locks.has(selected) ? (
                <>
                  <LockOpen />
                  {m.unlock}
                </>
              ) : (
                <>
                  <Lock />
                  {m.lock}
                </>
              )}
              {selected !== undefined && number(selected + 1)}
            </Button>
          </div>
          <h2 className="mx-auto w-fit max-w-full rounded-md bg-muted px-6 py-1 text-center text-sm font-medium">
            {m.front}
          </h2>
          <div dir="ltr" className="overflow-x-auto p-1">
            <div
              className="grid gap-1 sm:gap-2"
              style={{ ...grid, minWidth: columns * 3.5 + "rem" }}
            >
              {seats.map((name, i) => (
                <button
                  key={i}
                  id={id + i}
                  type="button"
                  aria-pressed={selected === i}
                  aria-label={[
                    label(i),
                    name || m.empty,
                    locks.has(i) ? m.locked : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  className="grid min-h-16 cursor-pointer content-start gap-1 rounded-lg border border-border bg-background p-1 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-default aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:ring-1 aria-pressed:ring-primary sm:p-2"
                  disabled={!ready}
                  onClick={() => pick(i)}
                >
                  <span className="flex items-center justify-between text-xs text-muted-foreground">
                    {number(i + 1)}
                    {locks.has(i) && <Lock className="size-3.5" />}
                  </span>
                  {name ? (
                    <bdi className="font-medium">{name}</bdi>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-end justify-end gap-3">
            <label className="grid gap-1 text-sm font-medium">
              {m.paper}
              <select
                disabled={!ready}
                className={selectClass}
                value={paper}
                onChange={(e) => setPaper(e.target.value)}
              >
                <option>A4</option>
                <option>Letter</option>
              </select>
            </label>
            <Button
              disabled={!ready}
              className={action}
              variant="outline"
              onClick={() => window.print()}
            >
              <Printer />
              {m.print}
            </Button>
          </div>
        </section>
      )}
    </div>
  )
}
