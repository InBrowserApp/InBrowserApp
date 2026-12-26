import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Unit } from "./core/vpd"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { air: "25", humidity: "60", leaf: "23" }
const blank = { air: "", humidity: "", leaf: "" }
export default function VpdCalculator({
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
  const empty = fields.every((k) => !values[k].trim())
  const { invalid, converted, result } = calculate(values, unit, lang)
  function format(n: number) {
    return (
      n.toLocaleString(
        lang,
        Math.abs(n) < 0.005 && n !== 0
          ? { maximumSignificantDigits: 2 }
          : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      ) + " kPa"
    )
  }
  const copy = result
    ? [
        m.air + " " + values.air.trim() + " " + unit,
        m.humidity + " " + values.humidity.trim() + "%",
        result.difference !== undefined &&
          m.leaf + " " + values.leaf.trim() + " " + unit,
        m.result + " " + format(result.air),
        result.difference !== undefined &&
          m.difference + " " + format(result.difference),
        m.actual + " " + format(result.actual),
      ]
        .filter(Boolean)
        .join("\n")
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
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setValues(
                !empty
                  ? blank
                  : unit === "°C"
                    ? example
                    : calculate(example, "°C", lang).converted
              )
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <Label htmlFor={id + k} className="block leading-snug">
              {m[k]}{" "}
              <bdi className={k === "air" ? "sr-only" : "whitespace-nowrap"}>
                ({k === "humidity" ? "%" : unit})
              </bdi>
            </Label>
            <div className="flex min-w-0 gap-2">
              <Input
                id={id + k}
                ref={k === "air" ? first : undefined}
                value={values[k]}
                autoComplete="off"
                dir="ltr"
                inputMode="decimal"
                className="h-11 min-w-0 font-mono md:text-base"
                aria-invalid={invalid[k]}
                aria-describedby={invalid[k] ? id + k + "error" : undefined}
                onChange={(e) =>
                  setValues({ ...values, [k]: e.currentTarget.value })
                }
              />
              {k === "air" && (
                <select
                  dir="ltr"
                  className="h-11 w-20 rounded-lg border border-input bg-background px-2"
                  aria-label={m.unit}
                  value={unit}
                  onChange={(e) => {
                    setValues(converted)
                    setUnit(e.currentTarget.value as Unit)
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
                {k === "humidity" ? m.humidityError : m.temperatureError}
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
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result ? (
            <>
              <bdi dir="ltr" className="text-4xl font-semibold tabular-nums">
                {format(result.air)}
              </bdi>
              <dl className="grid gap-3 border-t pt-4">
                {(["difference", "actual"] as const).map(
                  (key) =>
                    result[key] !== undefined && (
                      <div
                        key={key}
                        className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                      >
                        <dt className="text-sm text-muted-foreground">
                          {m[key]}
                        </dt>
                        <dd
                          dir="ltr"
                          className="text-xl font-medium tabular-nums"
                        >
                          {format(result[key])}
                        </dd>
                      </div>
                    )
                )}
              </dl>
              {!invalid.leaf &&
                (result.difference === undefined || result.difference <= 0) && (
                  <p className="rounded-lg bg-muted p-3 text-sm leading-relaxed">
                    {result.difference === undefined ? m.hint : m.condensation}
                  </p>
                )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.missing}</p>
          )}
        </div>
      </section>
    </div>
  )
}
