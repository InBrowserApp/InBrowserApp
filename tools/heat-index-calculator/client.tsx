import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Unit } from "./core/heat"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { source: "°C" as Unit, air: "32", humidity: "70" }
const blank = { source: "°C" as Unit, air: "", humidity: "" }

export default function HeatIndexCalculator({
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
  const [values, setValues] = useState(example)
  const [unit, setUnit] = useState<Unit>("°C")
  const empty = !values.air.trim() && !values.humidity.trim()
  const { invalid, air, extreme, result } = calculate(
    values.air,
    values.humidity,
    values.source,
    lang,
    unit
  )
  const other = unit === "°C" ? "°F" : "°C"
  function reading(text: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  function format(n: number, target: Unit, signed = false) {
    return (
      (Math.abs(n) < 0.05 ? 0 : n).toLocaleString(lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
        signDisplay: signed ? "exceptZero" : "auto",
      }) +
      " " +
      target
    )
  }
  const primary = result ? format(result[unit], unit) : ""
  const secondary = result ? format(result[other], other) : ""
  const difference = result ? format(result.diff, unit, true) : ""
  const copy = result
    ? [
        m.air + ": " + reading(air.trim() + " " + unit),
        m.humidity + ": " + reading(values.humidity.trim()),
        m.result + ": " + reading(primary + " / " + secondary),
        m.difference + ": " + reading(difference),
        m.note,
      ].join("\n")
    : ""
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
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setValues(empty ? example : blank)
              if (empty) setUnit("°C")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {(["air", "humidity"] as const).map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <Label htmlFor={id + k}>{m[k]}</Label>
            <div className="flex min-w-0 gap-2">
              <Input
                ref={k === "air" ? first : undefined}
                id={id + k}
                value={k === "air" ? air : values.humidity}
                autoComplete="off"
                dir="ltr"
                inputMode="decimal"
                className="h-11 min-w-0 tabular-nums md:text-base"
                aria-invalid={invalid[k]}
                aria-describedby={invalid[k] ? id + k + "error" : undefined}
                onChange={(e) =>
                  setValues({
                    ...values,
                    [k]: e.target.value,
                    source: k === "air" ? unit : values.source,
                  })
                }
              />
              {k === "air" && (
                <select
                  aria-label={m.unit}
                  className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                  dir="ltr"
                  value={unit}
                  onChange={() => {
                    if (invalid.air) setValues({ ...values, source: other })
                    setUnit(other)
                  }}
                >
                  <option>°C</option>
                  <option>°F</option>
                </select>
              )}
            </div>
            {invalid[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {k === "air" ? m.airError : m.humidityError}
              </p>
            )}
          </div>
        ))}
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              disabled={!ready}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 whitespace-normal"
            />
          )}
        </div>
        <div role="status" className="grid gap-4 tabular-nums">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-3">
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {primary}
                </bdi>
                <bdi dir="ltr" className="text-lg text-muted-foreground">
                  {secondary}
                </bdi>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                <span className="text-sm">{m.difference}</span>
                <bdi dir="ltr" className="text-lg font-medium">
                  {difference}
                </bdi>
              </div>
            </>
          ) : extreme ? (
            <p className="font-medium text-destructive">{m.extreme}</p>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
