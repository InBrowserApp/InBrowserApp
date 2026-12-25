import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, type Settings, type Values } from "./core/power"
import type english from "./messages/en.json"

export type Messages = typeof english
const defaults: Settings = {
  supply: "single",
  reference: "lines",
  unit: "W",
  target: "current",
}
const example: Values = {
  power: "1500",
  current: "",
  voltage: "120",
  factor: "1",
}
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function WattsToAmpsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, setSettings] = useState(defaults)
  const [values, setValues] = useState(example)
  const { target, supply, reference, unit } = settings
  const { fields, errors, formula, result, apparent } = calculate(
    values,
    settings,
    lang
  )
  const units = { power: unit, current: "A", voltage: "V", factor: "" }
  const copy = result
    ? [
        m[supply],
        ...(supply === "three" ? [m[reference]] : []),
        ...fields.map(
          (k) => m[k] + ": " + (values[k].trim() + " " + units[k]).trim()
        ),
        m[target] + ": " + result,
        ...(apparent ? [m.apparent + ": " + apparent] : []),
      ].join("\n")
    : ""
  function choices<K extends "supply" | "reference">(
    key: K,
    options: Settings[K][]
  ) {
    return (
      <fieldset className="min-w-0">
        <legend className="text-sm font-medium">{m[key]}</legend>
        <div className="mt-1 flex flex-wrap gap-x-4">
          {options.map((option) => (
            <label
              key={option}
              className="flex min-h-9 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name={id + key}
                checked={settings[key] === option}
                onChange={() => setSettings({ ...settings, [key]: option })}
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
              />
              {m[option]}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} aria-label={m.direction} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.direction}</h2>
          <div dir="ltr" className="flex gap-1 rounded-lg bg-muted p-1">
            {(["current", "power"] as const).map((key) => (
              <Button
                type="button"
                key={key}
                variant={target === key ? "default" : "ghost"}
                aria-pressed={target === key}
                onClick={() => setSettings({ ...settings, target: key })}
              >
                {key === "current" ? "W → A" : "A → W"}
              </Button>
            ))}
          </div>
        </div>
        {choices("supply", ["dc", "single", "three"])}
        {supply === "three" && choices("reference", ["lines", "neutral"])}
        {fields.map((k) => {
          const error = errors[k]
          const note = id + k + "note"
          return (
            <div className="grid min-w-0 gap-2" key={k}>
              <Label htmlFor={id + k}>{m[k]}</Label>
              <div className="flex items-center gap-2">
                <Input
                  id={id + k}
                  className="h-11 min-w-0"
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[k]}
                  onChange={(e) =>
                    setValues({ ...values, [k]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={error || k === "factor" ? note : undefined}
                />
                {k === "power" ? (
                  <select
                    className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2"
                    aria-label={m.unit}
                    dir="ltr"
                    value={unit}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        unit: e.target.value as Settings["unit"],
                      })
                    }
                  >
                    <option>W</option>
                    <option>kW</option>
                  </select>
                ) : (
                  k !== "factor" && (
                    <span dir="ltr" className="w-20 shrink-0 px-2">
                      {units[k]}
                    </span>
                  )
                )}
              </div>
              {error ? (
                <p role="alert" id={note} className="text-sm text-destructive">
                  {m[error]}
                </p>
              ) : (
                k === "factor" && (
                  <p className="text-sm text-muted-foreground" id={note}>
                    {m.hint}
                  </p>
                )
              )}
            </div>
          )
        })}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className={action}
            onClick={() => {
              setSettings(defaults)
              setValues(example)
            }}
          >
            {m.example}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className={action}
            onClick={() =>
              setValues({ power: "", current: "", voltage: "", factor: "" })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className={panel + " bg-muted/30"}>
        <dl aria-live="polite" className="grid gap-4 tabular-nums">
          <div className="grid gap-2">
            <dt className="font-medium">{m[target]}</dt>
            <dd className="text-3xl font-semibold">
              <bdi dir="ltr">{result ?? "—"}</bdi>
            </dd>
          </div>
          {supply !== "dc" && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <dt>{m.apparent}</dt>
              <dd className="text-xl font-semibold">
                <bdi dir="ltr">{apparent ?? "—"}</bdi>
              </dd>
            </div>
          )}
        </dl>
        <code className="text-sm">
          <bdi dir="ltr">{formula}</bdi>
        </code>
        {!result && !Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">{m.prompt}</p>
        )}
        <ToolCopyButton
          variant="default"
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
