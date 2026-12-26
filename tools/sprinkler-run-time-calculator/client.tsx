/// <reference lib="es2023.intl" />
import { useId, useMemo, useState, useEffect, useRef } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { cups, timing, initial, type Key } from "./core/sprinkler"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"

export default function SprinklerRunTimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(initial)
  const { data, line, zero } = useMemo(
    () => cups(input.depths, lang),
    [input.depths, lang]
  )
  const { total, each, rate, errors } = timing(input, data, lang)
  const example =
    !input.depths.trim() &&
    !input.target.trim() &&
    (!input.duration.trim() || input.duration === initial.duration) &&
    (!input.cycles.trim() || input.cycles === initial.cycles)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
    .format
  function depth(value: Decimal) {
    return value.gt(0) && value.lt(0.0001)
      ? "< " + format(0.0001)
      : format(value.toFixed() as `${number}`)
  }
  function time(value: Decimal) {
    const rounded = value.round()
    const minutes = rounded.divToInt(60)
    const seconds = rounded.mod(60)
    const unit = (n: Decimal | number, unit: "minute" | "second") =>
      new Intl.NumberFormat(lang, { style: "unit", unit }).format(
        n.toFixed() as `${number}`
      )
    if (value.lt(1)) return "< " + unit(1, "second")
    return [
      minutes.gt(0) && unit(minutes, "minute"),
      seconds.gt(0) && unit(seconds, "second"),
    ]
      .filter(Boolean)
      .join(" ")
  }
  const cupError = line
    ? m.invalid.replace("{line}", format(line))
    : zero
      ? m.zero
      : undefined
  function field(key: Exclude<Key, "depths">) {
    return (
      <div
        className={
          "row-span-3 grid min-w-0 grid-rows-subgrid" +
          (key === "cycles" ? " max-sm:col-span-2" : "")
        }
      >
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]}
        </label>
        <Input
          id={id + key}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          inputMode={key === "cycles" ? "numeric" : "decimal"}
          autoComplete="off"
          onFocus={(e) => e.currentTarget.select()}
          value={input[key]}
          onChange={(e) => set({ ...input, [key]: e.target.value })}
          aria-invalid={errors[key]}
          aria-describedby={errors[key] ? id + key + "err" : undefined}
        />
        {errors[key] && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {key === "cycles" ? m.whole : m.positive}
          </p>
        )}
      </div>
    )
  }
  const rows = data
    ? ([
        [m.count, format(data.count)],
        [m.average, depth(data.average)],
        [m.range, depth(data.low) + " – " + depth(data.high)],
        [m.rate, rate ? depth(rate) : "—"],
      ] as const)
    : []
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.test}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              set(
                example
                  ? {
                      ...initial,
                      depths: "2 3 3 4",
                      target: "10",
                      cycles: "2",
                    }
                  : { ...initial, duration: "" }
              )
              area.current?.focus()
              if (example) queueMicrotask(() => area.current?.select())
            }}
          >
            {example ? <BookOpen /> : <Eraser />}
            {example ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor={id + "cups"} className="text-sm font-medium">
            {m.depths}
          </label>
          <Textarea
            id={id + "cups"}
            ref={area}
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            className="field-sizing-fixed h-24 resize-y tabular-nums md:text-base"
            value={input.depths}
            onChange={(e) => set({ ...input, depths: e.target.value })}
            aria-invalid={!!cupError}
            aria-describedby={id + "hint"}
          />
          <div id={id + "hint"} className="grid gap-1.5 text-sm">
            <p className="text-muted-foreground">{m.hint}</p>
            {cupError && (
              <p role="alert" className="text-destructive">
                {cupError}
              </p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-3">
          {field("duration")}
          {field("target")}
          {field("cycles")}
        </div>
      </fieldset>
      <section className={panel}>
        <h2 className="font-semibold">{m.results}</h2>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-3 tabular-nums"
        >
          {total ? (
            <strong className="text-3xl font-semibold">
              <bdi>{time(total)}</bdi>
            </strong>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
          {each && (
            <div className={row + " rounded-lg bg-muted p-3"}>
              {m.each}
              <strong>
                <bdi>{time(each)}</bdi>
              </strong>
            </div>
          )}
          {data && (
            <>
              <dl className="divide-y">
                {rows.map(([label, value]) => (
                  <div key={label} className={row + " py-2 text-sm"}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {data.low.isZero() && (
                <p className="text-sm font-medium">{m.dry}</p>
              )}
              <p className="text-sm text-muted-foreground">{m.units}</p>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
