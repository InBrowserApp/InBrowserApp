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
  type Component,
  type Field,
} from "./reactance"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank = { frequency: "", capacitance: "", inductance: "", reactance: "" }
const initialOutput = { ...defaults, capacitance: "µF" }
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full min-w-0 whitespace-normal"
const row = "flex flex-wrap items-center justify-between gap-2"

export default function ReactanceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [component, setComponent] = useState<Component>("capacitance")
  const [target, setTarget] = useState<Field>("reactance")
  const [input, setInput] = useState(example)
  const [chosen, setChosen] = useState(defaults)
  const [outputs, setOutputs] = useState(initialOutput)
  const selected = { ...chosen, [target]: outputs[target] }
  const { fields, known, invalid, result } = calculate(
    component,
    target,
    input,
    selected,
    lang
  )
  const empty = known.every((k) => !input[k])
  const capacitor = component === "capacitance"
  const phase = capacitor ? m.leads : m.lags
  const copy = result
    ? [
        capacitor ? m.capacitor : m.inductor,
        ...known.map(
          (k) =>
            m[k] + " · \u2066" + input[k].trim() + " " + chosen[k] + "\u2069"
        ),
        result.formula,
        m[target] +
          " · \u2066" +
          result.value +
          " " +
          outputs[target] +
          "\u2069",
        result.impedance,
        phase,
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
        <div className="grid grid-cols-2 rounded-lg bg-muted p-1">
          {(["capacitance", "inductance"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              variant={component === k ? "default" : "ghost"}
              aria-pressed={component === k}
              onClick={() => {
                if (target === component) setTarget(k)
                setComponent(k)
              }}
            >
              {k === "capacitance" ? m.capacitor : m.inductor}
            </Button>
          ))}
        </div>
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
                  setOutputs(initialOutput)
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
          <output className="text-3xl font-semibold tabular-nums" dir="ltr">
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
              {result.formula}
            </bdi>
            <div className="grid gap-2 border-t pt-4">
              <h3 className="text-sm text-muted-foreground">{m.impedance}</h3>
              <bdi
                dir="ltr"
                className="justify-self-start text-lg font-medium tabular-nums"
              >
                {result.impedance}
              </bdi>
              <p className="text-sm">{phase}</p>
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
