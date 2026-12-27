import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  defaults,
  example,
  units,
  fields,
  formulas,
  tolerances,
  type Tolerance,
  type Field,
} from "./resonance"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank = { frequency: "", capacitance: "", inductance: "" }
const typical = { lTolerance: 5, cTolerance: 10 } as const
const toleranceKeys = ["lTolerance", "cTolerance"] as const
type Tolerances = Record<(typeof toleranceKeys)[number], Tolerance>
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full min-w-0 whitespace-normal"
const row = "flex flex-wrap items-center justify-between gap-2"

export default function LcResonantFrequencyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("frequency")
  const [limits, setLimits] = useState<Tolerances>(typical)
  const [input, setInput] = useState(example)
  const [chosen, setChosen] = useState(defaults)
  const [outputs, setOutputs] = useState(defaults)
  const selected = { ...chosen, [target]: outputs[target] }
  const { known, invalid, result } = calculate(
    target,
    input,
    selected,
    limits.lTolerance,
    limits.cTolerance,
    lang
  )
  const empty = known.every((k) => !input[k].trim())
  const formula = formulas[target]
  function percent(value: number) {
    return "±" + (value / 100).toLocaleString(lang, { style: "percent" })
  }
  function line(label: string, value: string) {
    return label + " · \u2066" + value + "\u2069"
  }
  const copy = result
    ? [
        ...known.map((k) => line(m[k], input[k].trim() + " " + selected[k])),
        formula,
        line(m[target], result.value + " " + selected[target]),
        ...toleranceKeys.map((k) => line(m[k], percent(limits[k]))),
        line(
          m.range,
          result.minimum + " – " + result.maximum + " " + selected.frequency
        ),
      ].join("\n")
    : ""
  function unit(k: Field) {
    return (
      <select
        dir="ltr"
        className={selectClass + " w-24 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) => {
          const change = k === target ? setOutputs : setChosen
          const value = e.target.value
          change((current) => ({ ...current, [k]: value }))
        }}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-2">
          <div className={row}>
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              className={action}
              size="sm"
              variant="ghost"
              onClick={() => {
                setInput(empty ? example : blank)
                if (empty) {
                  setChosen(defaults)
                  setOutputs(defaults)
                  setLimits(typical)
                }
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={selectClass}
            id={id}
            value={target}
            onChange={(e) => setTarget(e.target.value as Field)}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {known.map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <Label htmlFor={id + k} className="leading-snug">
              {m[k]}
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                className="h-11 min-w-0 tabular-nums md:text-base"
                inputMode="decimal"
                autoComplete="off"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  invalid.includes(k) ? id + "error" : undefined
                }
                value={input[k]}
                onChange={(e) => setInput({ ...input, [k]: e.target.value })}
              />
              {unit(k)}
            </div>
          </div>
        ))}
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {toleranceKeys.map((k) => (
            <div className="flex min-w-0 flex-col justify-end gap-2" key={k}>
              <Label className="leading-snug text-balance" htmlFor={id + k}>
                {m[k]}
              </Label>
              <select
                dir="ltr"
                className={selectClass}
                id={id + k}
                value={limits[k]}
                onChange={(e) =>
                  setLimits({
                    ...limits,
                    [k]: Number(e.target.value) as Tolerance,
                  })
                }
              >
                {tolerances.map((v) => (
                  <option key={v} value={v}>
                    {percent(v)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        {!!invalid.length && (
          <p
            className="text-sm text-destructive"
            id={id + "error"}
            role="alert"
          >
            {m.invalid}
          </p>
        )}
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className={row}>
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div className={row}>
          <output
            aria-label={m[target] + " (" + selected[target] + ")"}
            className="text-3xl font-semibold tabular-nums"
            dir="ltr"
          >
            {result?.value ?? "—"}
          </output>
          {unit(target)}
        </div>
        {result ? (
          <>
            <bdi
              dir="ltr"
              className="justify-self-start font-mono text-sm text-muted-foreground"
            >
              {formula}
            </bdi>
            <div className="grid gap-3 border-t pt-4">
              <h3 className="font-medium">{m.range}</h3>
              <dl className="grid gap-2">
                {(["minimum", "maximum"] as const).map((k) => (
                  <div className={row} key={k}>
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd dir="ltr" className="font-medium tabular-nums">
                      {result[k]} {selected.frequency}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </>
        ) : (
          !invalid.length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </section>
    </fieldset>
  )
}
