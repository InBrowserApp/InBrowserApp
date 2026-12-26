import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Download, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { calculate, mileageCsv, type Trip } from "./core/mileage"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank: Trip = { date: "", note: "", distance: "", round: false }
export default function MileageReimbursementCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  // Native date inputs can retain partially entered dates even when their value is empty.
  const nextKey = useRef(1)
  const [trips, setTrips] = useState([{ ...blank, key: 0 }])
  function newTrip(values: Partial<Trip> = {}) {
    return { ...blank, ...values, key: nextKey.current++ }
  }
  const [unit, setUnit] = useState(lang === "en" ? "mi" : "km")
  const [rate, setRate] = useState("")
  const claim = calculate(trips, rate, lang)
  const { rows, total } = claim
  const empty =
    !rate &&
    trips.length === 1 &&
    trips.every((t) => !t.date && !t.note && !t.distance && !t.round)
  const decimal = new Intl.NumberFormat(lang, { useGrouping: false })
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  function focus(i: number) {
    requestAnimationFrame(() => document.getElementById(id + i)?.focus())
  }
  function update(i: number, patch: Partial<Trip>) {
    setTrips(trips.map((t, j) => (i === j ? { ...t, ...patch } : t)))
  }
  return (
    <form
      className="grid min-w-0 gap-4 wrap-anywhere"
      data-tool="mileage-reimbursement-calculator"
      onSubmit={(e) => {
        e.preventDefault()
        const csv = mileageCsv(claim, unit, m)
        if (csv)
          downloadBlob(
            new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
            "mileage-log.csv"
          )
      }}
    >
      <div className="grid min-w-0 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.unit}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="mi">{m.mi}</option>
            <option value="km">{m.km}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.rate.replace("{unit}", unit)}
          <Input
            className="h-11 font-normal md:text-base"
            autoComplete="off"
            inputMode="decimal"
            dir="ltr"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            aria-invalid={claim.rate === "invalid"}
            aria-describedby={
              claim.rate === "invalid" ? id + "rate" : id + "hint"
            }
          />
        </label>
        {claim.rate === "invalid" && (
          <p
            id={id + "rate"}
            className="text-sm text-destructive sm:order-last sm:col-span-full"
          >
            {m.rateError}
          </p>
        )}
        <Button
          type="button"
          className="h-auto min-h-11 justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => {
            if (empty) {
              setRate(decimal.format(0.65))
              setTrips([
                newTrip({
                  note: m.visit,
                  distance: decimal.format(12.5),
                  round: true,
                }),
                newTrip({ note: m.training, distance: "8" }),
              ])
            } else {
              setTrips([newTrip()])
              setRate("")
            }
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>

      <p id={id + "hint"} className="text-sm text-muted-foreground">
        {m.hint} {m.twice}
      </p>
      <div className="grid min-w-0 gap-3">
        {rows.map(({ trip, distance, cents }, i) => {
          const number = (i + 1).toLocaleString(lang)
          const title = m.trip.replace("{number}", number)
          return (
            <div
              role="group"
              aria-label={title}
              key={trip.key}
              className="grid min-w-0 gap-3 rounded-xl border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">{title}</h2>
                <div className="flex items-center gap-2">
                  {cents !== null && (
                    <span className="text-sm">
                      {m.amount} ·{" "}
                      <bdi className="font-semibold tabular-nums">
                        {money.format(cents / 100)}
                      </bdi>
                    </span>
                  )}
                  {rows.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={m.remove.replace("{number}", number)}
                      onClick={() => {
                        setTrips(trips.filter((_, j) => i !== j))
                        focus(Math.min(i, trips.length - 2))
                      }}
                    >
                      <Trash2 />
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:items-end lg:grid-cols-[1fr_1fr_1fr_1.5fr]">
                <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {m.distance.replace("{unit}", unit)}
                  <Input
                    id={id + i}
                    dir="ltr"
                    inputMode="decimal"
                    autoComplete="off"
                    value={trip.distance}
                    onChange={(e) => update(i, { distance: e.target.value })}
                    className="h-11 font-normal md:text-base"
                    aria-invalid={distance === "invalid"}
                    aria-describedby={
                      distance === "invalid" ? id + i + "err" : undefined
                    }
                  />
                </label>
                {distance === "invalid" && (
                  <p
                    id={id + i + "err"}
                    className="text-sm text-destructive sm:order-last sm:col-span-full"
                  >
                    {m.distanceError}
                  </p>
                )}
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-primary"
                    checked={trip.round}
                    onChange={(e) => update(i, { round: e.target.checked })}
                  />
                  {m.round}
                </label>
                <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {m.date} · {m.optional}
                  <Input
                    type="date"
                    dir="ltr"
                    className="h-11 min-w-0 font-normal md:text-base dark:scheme-dark"
                    value={trip.date}
                    onChange={(e) => update(i, { date: e.target.value })}
                  />
                </label>
                <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {m.note}
                  <Input
                    dir="auto"
                    autoComplete="off"
                    className="h-11 font-normal md:text-base"
                    placeholder={m.optional}
                    value={trip.note}
                    onChange={(e) => update(i, { note: e.target.value })}
                  />
                </label>
              </div>
            </div>
          )
        })}
      </div>
      <Button
        className="h-auto min-h-11 justify-self-start whitespace-normal"
        type="button"
        variant="outline"
        onClick={() => {
          setTrips([...trips, newTrip()])
          focus(trips.length)
        }}
      >
        <Plus />
        {m.add}
      </Button>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-muted/50 p-5">
        <div role="status" className="grid gap-1">
          <h2 className="text-sm font-medium">{m.total}</h2>
          {total ? (
            <>
              <strong className="text-3xl tracking-tight tabular-nums">
                <bdi>{money.format(total.cents / 100)}</bdi>
              </strong>
              <span className="text-sm text-muted-foreground">
                {m.covered} ·{" "}
                <bdi>
                  {decimal.format(total.covered / 100)} {unit}
                </bdi>
              </span>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <Button
          type="submit"
          className="h-auto min-h-11 whitespace-normal"
          disabled={!total}
        >
          <Download />
          {m.download}
        </Button>
      </div>
    </form>
  )
}
