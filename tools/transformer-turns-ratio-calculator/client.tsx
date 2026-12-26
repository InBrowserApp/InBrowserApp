/// <reference lib="es2023.intl" />
import { useState, useEffect, useId, useRef } from "react"
import Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Mode, type Key } from "./core/ratio"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const sample = { vp: "24", vs: "6", np: "200", ns: "50" }
const blank = { vp: "", vs: "", np: "", ns: "" }
export default function TransformerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [values, setValues] = useState(sample)
  const [mode, setMode] = useState<Mode>("voltage")
  const voltage = mode === "voltage"
  const [primary, secondary, extra] = fields[mode]
  const empty = fields[mode].every((k) => !values[k].trim())
  const { invalid, result } = calculate(values, mode, lang)
  function hint() {
    if (invalid[primary] || invalid[secondary]) return
    if (!result) return voltage ? m.missingVoltage : m.missingTurns
    if (!result.output && !invalid[extra])
      return voltage ? m.hintVoltage : m.hintTurns
    return undefined
  }
  const message = hint()
  function display(n: Decimal) {
    // A rounded display must not push an ideal turn count across a half-turn.
    if (voltage && n === result?.output && result.whole) {
      const turns = n.toDecimalPlaces(6, Decimal.ROUND_DOWN)
      if (turns.isZero())
        return (
          "< " + (0.000001).toLocaleString(lang, { maximumFractionDigits: 6 })
        )
      return new Intl.NumberFormat(lang, {
        maximumFractionDigits: 6,
        useGrouping: false,
      }).format(turns.toFixed() as `${number}`)
    }
    return new Intl.NumberFormat(lang, {
      maximumSignificantDigits: n.isInteger() ? undefined : 8,
      useGrouping: false,
    }).format(n.toFixed() as `${number}`)
  }
  function ratio() {
    if (!result) return "—"
    const { direction, factor } = result
    const one = (1).toLocaleString(lang)
    const large = display(factor)
    if (direction !== "equal" && one === large)
      return values[primary] + " : " + values[secondary]
    return direction === "up" ? one + " : " + large : large + " : " + one
  }
  function row(title: string, value: Decimal, unit = "") {
    return (
      <div className={bar + " border-t pt-3"}>
        <dt className="text-sm">{title}</dt>
        <dd className="font-semibold">
          <bdi dir="ltr">
            {display(value)}
            {unit}
          </bdi>
        </dd>
      </div>
    )
  }
  function field(k: Key) {
    const volts = k.startsWith("v")
    return (
      <div key={k} className="grid min-w-0 gap-1.5">
        <label htmlFor={id + k} className={bar + " text-sm font-medium"}>
          <span>
            {m[k]} {volts && <bdi>(V)</bdi>}
          </span>
          {k === extra && (
            <span className="text-xs text-muted-foreground">{m.optional}</span>
          )}
        </label>
        <Input
          ref={k === primary ? first : undefined}
          dir="ltr"
          id={id + k}
          value={values[k]}
          autoComplete="off"
          inputMode={volts ? "decimal" : "numeric"}
          className="h-11 tabular-nums md:text-base"
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setValues({ ...values, [k]: e.target.value })}
          aria-invalid={!!invalid[k]}
          aria-describedby={invalid[k] ? id + k + "err" : undefined}
        />
        {invalid[k] && (
          <p
            id={id + k + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {volts ? m.voltageError : m.turnsError}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.known}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setValues(empty ? sample : blank)
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["voltage", "turns"] as const).map((k) => (
            <Button
              key={k}
              aria-pressed={k === mode}
              variant={k === mode ? "outline" : "ghost"}
              className="h-auto min-h-10 min-w-0 px-1 whitespace-normal"
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields[mode].map(field)}
      </fieldset>
      <section className={panel} aria-live="polite">
        <div className={bar}>
          <h2 className="font-semibold">{m.ratio}</h2>
          {result && (
            <span className="rounded-md bg-muted px-2 py-1 text-sm">
              {m[result.direction]}
            </span>
          )}
        </div>
        <div className="grid gap-1">
          <bdi
            dir="ltr"
            className="justify-self-start text-4xl font-semibold tabular-nums"
          >
            {ratio()}
          </bdi>
          <p className="text-sm text-muted-foreground">{m.order}</p>
        </div>
        {result?.output && (
          <dl className="grid gap-3">
            {row(voltage ? m.ns : m.vs, result.output, voltage ? "" : " V")}
            {result.whole && result.rounded && (
              <>
                {row(m.whole, result.whole)}
                {row(m.rounded, result.rounded, " V")}
              </>
            )}
          </dl>
        )}
        {message && <p className="text-sm">{message}</p>}
        <p className="border-t pt-3 text-sm leading-relaxed text-muted-foreground">
          {m.ideal}
        </p>
      </section>
    </div>
  )
}
