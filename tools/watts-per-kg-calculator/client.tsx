import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { calculate, format, type Inputs, type Unit } from "./core/power"
import type en from "./messages/en.json"
export type Messages = typeof en

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 whitespace-normal max-w-full"

export default function WattsPerKgCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const example: Inputs = {
    weight: "75",
    unit: "kg",
    power: "250",
    target: (3.5).toLocaleString(lang),
  }
  const blank: Inputs = { weight: "", unit: "kg", power: "", target: "" }
  const [input, setInput] = useState(blank)
  const [unit, setUnit] = useState<Unit>("kg")
  const { displayWeight, errors, ratio, required, gap } = calculate(
    input,
    unit,
    lang
  )
  const invalid = Object.values(errors).some(Boolean)
  const rows: [string, string][] = []
  if (ratio) rows.push([m.ratio, format(ratio, lang) + " W/kg"])
  if (required) rows.push([m.required, format(required, lang) + " W"])
  if (gap)
    rows.push([
      gap.isZero() ? m.met : gap.gt(0) ? m.below : m.above,
      format(gap.abs(), lang) + " W",
    ])
  const summary =
    !invalid && rows.length
      ? [
          m.weight + ": " + input.weight.trim() + " " + input.unit,
          ...(ratio ? [m.power + ": " + input.power.trim() + " W"] : []),
          ...(required
            ? [input.target.trim() + " W/kg → " + format(required, lang) + " W"]
            : []),
          ...rows
            .filter(([key]) => key !== m.required)
            .map(([key, value]) => key + ": " + value),
        ].join("\n")
      : ""
  function field(key: "weight" | "power" | "target", hint?: string) {
    const name = id + key
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={name} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={name}
            dir="ltr"
            inputMode="decimal"
            placeholder={
              key === "weight" && unit === "lb" ? "165" : example[key]
            }
            autoComplete="off"
            className="h-11 min-w-0 font-mono md:text-base"
            value={key === "weight" ? displayWeight : input[key]}
            aria-invalid={errors[key]}
            aria-describedby={
              errors[key] ? name + "error" : hint ? name + "hint" : undefined
            }
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value,
                unit: key === "weight" ? unit : input.unit,
              })
            }
          />
          {key === "weight" && (
            <div role="group" aria-label={m.unit} className="flex gap-1">
              {(["kg", "lb"] as const).map((u) => (
                <Button
                  key={u}
                  className="h-11 px-3"
                  aria-pressed={u === unit}
                  variant={u === unit ? "default" : "outline"}
                  onClick={() => setUnit(u)}
                >
                  {u}
                </Button>
              ))}
            </div>
          )}
        </div>
        {errors[key] ? (
          <p
            id={name + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[`${key}Error`]}
          </p>
        ) : (
          hint && (
            <p id={name + "hint"} className="text-sm text-muted-foreground">
              {hint}
            </p>
          )
        )}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 md:grid-cols-2"
    >
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.inputs}</h2>
          <div className="flex flex-wrap gap-2">
            <Button
              className={action}
              size="sm"
              variant="outline"
              onClick={() => {
                setUnit("kg")
                setInput(example)
              }}
            >
              {m.example}
            </Button>
            <Button
              className={action}
              size="sm"
              variant="ghost"
              onClick={() => {
                setInput({ ...blank, unit })
                document.getElementById(id + "weight")?.focus()
              }}
            >
              {m.clear}
            </Button>
          </div>
        </div>
        {field("weight", m.hint)}
        {field("power", m.powerHint)}
        {field("target")}
      </section>
      <section className={panel}>
        <div aria-live="polite" aria-atomic="true">
          {rows.length ? (
            <dl className="divide-y">
              {rows.map(([key, value], i) => (
                <div
                  key={key}
                  className={
                    i === 0 ? "grid gap-2 pb-4" : bar + " pt-4 not-last:pb-4"
                  }
                >
                  <dt className="text-sm text-muted-foreground">{key}</dt>
                  <dd
                    className={
                      i === 0
                        ? "text-3xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={summary}
          value={summary}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </fieldset>
  )
}
