import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Unit } from "./core/dew"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { air: "22", humidity: "60", surface: "12" }
const blank = { air: "", humidity: "", surface: "" }
export default function DewPointCalculator({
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
  const {
    invalid,
    converted,
    result,
    spread,
    comparison,
    freezing,
    outOfRange,
  } = calculate(values, unit, lang)
  function format(n: number) {
    return (
      (Math.abs(n) < 0.005 ? 0 : n).toLocaleString(lang, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) +
      " " +
      unit
    )
  }
  const copy =
    result === undefined
      ? ""
      : [
          m.air + " " + values.air.trim() + " " + unit,
          m.humidity + " " + values.humidity.trim() + "%",
          comparison && m.surface + " " + values.surface.trim() + " " + unit,
          m.result + " " + format(result),
          m.spread + " " + format(spread),
          comparison && m[comparison],
          freezing && m.freezing,
        ]
          .filter(Boolean)
          .join("\n")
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
                inputMode={k === "humidity" ? "decimal" : "text"}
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
              {!invalid.surface && (
                <p className="rounded-lg bg-muted p-3 text-sm leading-relaxed">
                  {comparison ? m[comparison] : m.hint}
                </p>
              )}
              {freezing && (
                <p className="text-sm text-muted-foreground">{m.freezing}</p>
              )}
            </>
          ) : outOfRange ? (
            <p role="alert" className="text-sm text-destructive">
              {m.rangeError}
            </p>
          ) : invalid.air || invalid.humidity ? (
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
