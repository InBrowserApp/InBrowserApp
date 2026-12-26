import { useEffect, useId, useRef, useState } from "react"
import type { Decimal } from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Plus, RotateCcw, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  initial,
  totals,
  diameters,
  lengths,
  type Run,
  type Field,
} from "./core/volume"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PipeVolumeCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [runs, setRuns] = useState([initial])
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const lastDiameter = useRef<HTMLInputElement>(null)
  const previousCount = useRef(runs.length)
  useEffect(() => {
    if (runs.length > previousCount.current) lastDiameter.current?.focus()
    previousCount.current = runs.length
  }, [runs.length])
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 8,
  })
  const format = (n: Decimal, unit: string) =>
    fmt.format(n.toNumber()) + " " + unit
  const rows = runs.map((run, i) => {
    const { errors, result } = calculate(run, lang)
    const feet = run.lengthUnit === "ft"
    const label = m.run.replace("{n}", String(i + 1))
    const values = result && {
      inside: format(result.inside, result.diameterUnit),
      length: format(result.length, run.lengthUnit),
      count: result.count.toFixed(),
      linear: format(result.linear, feet ? "US gal/ft" : "L/m"),
      volume: format(result.volume, feet ? "US gal" : "L"),
    }
    return { run, label, errors, result, values }
  })
  const total = totals(rows)
  const summary = total
    ? ([
        [m.liters, format(total.liters, "L")],
        [m.cubic, format(total.cubic, "m³")],
        [m.us, format(total.us, "US gal")],
        [m.imperial, format(total.imperial, "Imp gal")],
      ] as const)
    : []
  const lines = rows.flatMap(({ label, values: v }) =>
    v ? [[label, v.inside, v.length, v.count, v.linear, v.volume]] : []
  )
  const text = total
    ? [
        [m.runs, m.inside, m.length, m.count, m.linear, m.volume],
        ...lines,
        [m.total],
        ...summary,
      ]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""

  function card(
    { run, label, errors, values }: (typeof rows)[number],
    index: number
  ) {
    function update(changes: Partial<Run>) {
      setRuns(runs.map((r) => (r === run ? { ...r, ...changes } : r)))
    }
    function field(key: Field) {
      const error = errors[key]
      const inputId = id + run.id + key
      const unit =
        key === "length"
          ? "lengthUnit"
          : run.useWall
            ? "outsideUnit"
            : "insideUnit"
      const showSelect = key !== "wall" && key !== "count"
      return (
        <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
          <label className="self-end font-medium" htmlFor={inputId}>
            {m[key]}
            {key === "wall" && <bdi dir="ltr"> ({run.outsideUnit})</bdi>}
          </label>
          <div className="flex gap-1.5">
            <Input
              id={inputId}
              ref={
                index === runs.length - 1 &&
                (key === "inside" || key === "outside")
                  ? lastDiameter
                  : undefined
              }
              dir="ltr"
              inputMode={key === "count" ? "numeric" : "decimal"}
              className="h-11 min-w-0 px-2 md:text-base"
              value={run[key]}
              onChange={(e) => update({ [key]: e.target.value })}
              aria-invalid={!!error}
              aria-describedby={error ? inputId + "err" : undefined}
            />
            {showSelect && (
              <select
                dir="ltr"
                className="h-11 rounded-md border border-input bg-background px-2 dark:scheme-dark"
                aria-label={key === "length" ? m.lengthUnit : m.diameterUnit}
                value={run[unit]}
                onChange={(e) => update({ [unit]: e.target.value })}
              >
                {Object.keys(key === "length" ? lengths : diameters).map(
                  (u) => (
                    <option key={u}>{u}</option>
                  )
                )}
              </select>
            )}
          </div>
          {error && (
            <p id={inputId + "err"} role="alert" className="text-destructive">
              {m[error]}
            </p>
          )}
        </div>
      )
    }
    return (
      <section
        key={run.id}
        aria-label={label}
        className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 text-sm sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-medium">{label}</h3>
          {runs.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={m.remove.replace("{n}", String(index + 1))}
              onClick={() => setRuns(runs.filter((r) => r !== run))}
            >
              <Trash2 />
            </Button>
          )}
        </div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-foreground"
            checked={run.useWall}
            onChange={(e) => update({ useWall: e.target.checked })}
          />
          {m.useWall}
        </label>
        <div className="grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
          {field(run.useWall ? "outside" : "inside")}
          {run.useWall && field("wall")}
          {field("length")}
          {field("count")}
        </div>
        {values && (
          <dl className="grid gap-2 border-t pt-3">
            {(["inside", "linear", "volume"] as const).map((k) =>
              k === "inside" && !run.useWall ? null : (
                <div key={k} className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{values[k]}</bdi>
                  </dd>
                </div>
              )
            )}
          </dl>
        )}
      </section>
    )
  }
  function add() {
    const last = runs[runs.length - 1]!
    const unit = last.useWall ? last.outsideUnit : last.insideUnit
    setRuns([
      ...runs,
      {
        ...initial,
        id: last.id + 1,
        useWall: last.useWall,
        insideUnit: unit,
        outsideUnit: unit,
        lengthUnit: last.lengthUnit,
        inside: "",
        length: "",
      },
    ])
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 grid-cols-1 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.runs}</h2>
          <Button size="sm" variant="ghost" onClick={() => setRuns([initial])}>
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {rows.map(card)}
        <Button variant="outline" onClick={add}>
          <Plus />
          {m.add}
        </Button>
      </div>
      <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5 lg:sticky lg:top-4">
        <h2 className="font-medium">{m.total}</h2>
        <div role="status" className="text-sm">
          {total ? (
            <dl className="grid gap-4">
              {summary.map(([label, value]) => (
                <div key={label} className="grid gap-1">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-medium tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.incomplete}</p>
          )}
        </div>
        {total && (
          <ToolCopyButton
            key={text}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </fieldset>
  )
}
