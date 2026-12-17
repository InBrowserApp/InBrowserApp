import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  formula,
  units,
  presets,
  type Field,
  type Medium,
  type Values,
} from "./core/wave"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { wavelength: "1", frequency: "100", speed: "343" }
const initialUnits = { wavelength: "m", frequency: "MHz", speed: "m/s" }
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
export default function WavelengthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("wavelength")
  const [medium, setMedium] = useState<Medium>("light")
  const [input, setInput] = useState<Values>(example)
  const [chosen, setChosen] = useState<Values>(initialUnits)
  const [outputUnits, setOutputUnits] = useState<Values>(initialUnits)
  const preset = target !== "speed" && medium !== "custom"
  const values = preset ? { ...input, speed: presets[medium] } : input
  const selected = { ...chosen, [target]: outputUnits[target] }
  if (preset) selected.speed = "m/s"
  const known = fields.filter((k) => k !== target)
  const editable = known.filter((k) => k !== "speed" || !preset)
  const empty = editable.every((k) => !input[k].trim())
  const { invalid, result, period } = calculate(target, values, selected, lang)
  const copy = result
    ? [
        ...known.map((k) => m[k] + " " + values[k].trim() + " " + selected[k]),
        formula[target],
        m[target] + " " + result + " " + selected[target],
        m.period + " " + period,
      ].join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        dir="ltr"
        className={selectClass + " w-24 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) =>
          k === target
            ? setOutputUnits({ ...outputUnits, [k]: e.target.value })
            : setChosen({ ...chosen, [k]: e.target.value })
        }
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-9 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example)
                  setChosen(initialUnits)
                  setOutputUnits(initialUnits)
                  setMedium("light")
                } else {
                  const next = { ...input }
                  for (const k of editable) next[k] = ""
                  setInput(next)
                }
                document.getElementById(id + editable[0])?.focus()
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
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {target !== "speed" && (
          <div className="grid gap-2">
            <Label htmlFor={id + "medium"}>{m.medium}</Label>
            <select
              id={id + "medium"}
              className={selectClass}
              value={medium}
              onChange={(e) => setMedium(e.target.value as Medium)}
            >
              <option value="light">{m.light}</option>
              <option value="sound">{m.sound}</option>
              <option value="custom">{m.custom}</option>
            </select>
            {preset && (
              <bdi
                dir="ltr"
                className="justify-self-start text-sm text-muted-foreground"
              >
                {values.speed} m/s
              </bdi>
            )}
          </div>
        )}
        {editable.map((k) => (
          <div key={k} className="grid gap-2">
            <Label htmlFor={id + k}>{m[k]}</Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  invalid.includes(k) ? id + "error" : undefined
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[k]}
                onChange={(e) => setInput({ ...input, [k]: e.target.value })}
              />
              {unit(k)}
            </div>
          </div>
        ))}
        {invalid.length > 0 && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m[target]}</h2>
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output className="text-3xl font-semibold tabular-nums" dir="ltr">
            {result ?? "—"}
          </output>
          {unit(target)}
        </div>
        <bdi
          className="justify-self-start font-mono text-sm text-muted-foreground"
          dir="ltr"
        >
          {formula[target]}
        </bdi>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
          <div className="grid gap-1 text-sm">
            {m.period}
            <bdi
              dir="ltr"
              className="justify-self-start font-mono text-muted-foreground"
            >
              T = 1 / f
            </bdi>
          </div>
          <output dir="ltr" className="font-medium tabular-nums">
            {period ?? "—"}
          </output>
        </div>
        {!preset && !result && !invalid.length && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
