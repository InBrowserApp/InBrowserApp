import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  speedRange,
  speeds,
  type Speed,
  type Temperature,
} from "./core/wind"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = {
  air: "",
  speed: "",
  source: "km/h" as Speed,
  temperature: "°C" as Temperature,
}
export default function WindChillCalculator({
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
  const [values, setValues] = useState(blank)
  const [unit, setUnit] = useState<Temperature>("°C")
  const [windUnit, setWindUnit] = useState<Speed>("km/h")
  const empty = !values.air.trim() && !values.speed.trim()
  const { invalid, converted, convertSpeed, result, spread } = calculate(
    values.air,
    values.speed,
    values.temperature,
    values.source,
    lang,
    unit
  )
  const air = unit === values.temperature ? values.air : converted
  function reading(text: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  function speedError() {
    const { min, max } = speedRange(windUnit)
    const fmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
    return m.speedError.replace(
      "{range}",
      reading(fmt.format(min) + "–" + fmt.format(max) + " " + windUnit)
    )
  }
  const speed =
    windUnit === values.source ? values.speed : convertSpeed(windUnit)
  function format(n: number) {
    return (
      (Math.abs(n) < 0.05 ? 0 : n).toLocaleString(lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }) +
      " " +
      unit
    )
  }
  const copy =
    result === undefined
      ? ""
      : [
          m.air + " " + reading(air.trim() + " " + unit),
          m.speed + " " + reading(speed.trim() + " " + windUnit),
          m.result + " " + reading(format(result)),
          m.spread + " " + reading(format(spread)),
          m.note,
        ].join("\n")
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.readings}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setValues(empty ? { ...blank, air: "-10", speed: "20" } : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {(["air", "speed"] as const).map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <Label htmlFor={id + k} className="block leading-snug">
              {m[k]}{" "}
              <bdi className="sr-only">({k === "speed" ? windUnit : unit})</bdi>
            </Label>
            <div className="flex min-w-0 gap-2">
              <Input
                id={id + k}
                ref={k === "air" ? first : undefined}
                value={k === "air" ? air : speed}
                autoComplete="off"
                dir="ltr"
                inputMode={k === "speed" ? "decimal" : "text"}
                className="h-11 min-w-0 font-mono md:text-base"
                aria-invalid={invalid[k]}
                aria-describedby={invalid[k] ? id + k + "error" : undefined}
                onChange={(e) =>
                  setValues(
                    k === "air"
                      ? {
                          ...values,
                          air: e.currentTarget.value,
                          temperature: unit,
                        }
                      : {
                          ...values,
                          speed: e.currentTarget.value,
                          source: windUnit,
                        }
                  )
                }
              />
              <select
                dir="ltr"
                className="h-11 w-24 rounded-lg border border-input bg-background px-2"
                aria-label={k === "air" ? m.unit : m.windUnit}
                value={k === "air" ? unit : windUnit}
                onChange={(e) => {
                  const next = e.currentTarget.value
                  if (k === "air") {
                    setUnit(next as Temperature)
                  } else {
                    setWindUnit(next as Speed)
                  }
                }}
              >
                {(k === "air" ? ["°C", "°F"] : Object.keys(speeds)).map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
            {invalid[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {k === "speed" ? speedError() : m.temperatureError}
              </p>
            )}
          </div>
        ))}
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result !== undefined ? (
            <>
              <bdi
                dir="ltr"
                className="justify-self-start text-4xl font-semibold tabular-nums"
              >
                {format(result)}
              </bdi>
              <div className="grid gap-1 border-y py-4">
                <span className="text-sm text-muted-foreground">
                  {m.spread}
                </span>
                <bdi
                  dir="ltr"
                  className="justify-self-start text-xl font-medium tabular-nums"
                >
                  {format(spread)}
                </bdi>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {m.note}
              </p>
            </>
          ) : invalid.air || invalid.speed ? (
            <span aria-hidden="true" className="text-4xl text-muted-foreground">
              —
            </span>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
