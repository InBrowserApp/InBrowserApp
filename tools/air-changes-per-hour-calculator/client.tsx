import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  visibleFields,
  factors,
  type Field,
  type Settings,
  type Values,
} from "./core/air"
import type english from "./messages/en.json"
export type Messages = typeof english

function example(lang: string): Values {
  return {
    length: "5",
    width: "4",
    height: (2.5).toLocaleString(lang),
    volume: "50",
    flow: "200",
    target: "4",
  }
}
const defaults: Settings = {
  solve: "ach",
  room: "dimensions",
  unit: "m",
  flowUnit: "m³/h",
}
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"

export default function AirChangesCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(() => example(lang))
  const [settings, setSettings] = useState(defaults)
  const { solve, room, unit } = settings
  const { size, known } = visibleFields(settings)
  const empty = [...size, known].every((k) => !input[k].trim())
  const { invalid, result, nextVolume, nextRate } = calculate(
    input,
    settings,
    lang
  )
  const title = solve === "ach" ? m.ach : m.required
  const primary =
    result && (solve === "ach" ? result.ach + " ACH" : result.flow + " m³/h")
  const rows = result
    ? ([
        [m.volume, result.volume],
        ...(solve === "ach"
          ? [[m.flow, result.flow + " m³/h"]]
          : [[m.target, result.ach + " ACH"]]),
        ["CFM", result.cfm],
        ["L/s", result.liters],
      ] as const)
    : []
  const copy = primary
    ? [[title, primary], ...rows]
        .map(([label, value]) => label + " · \u2066" + value + "\u2069")
        .join("\n")
    : ""
  const clearOtherSize =
    room === "volume" ? { length: "", width: "", height: "" } : { volume: "" }
  function changeSetting(key: keyof Settings, value: string) {
    if (key === "solve")
      setInput({ ...input, [solve === "ach" ? "target" : "flow"]: nextRate })
    if (key === "room" && value === "volume" && nextVolume)
      setInput({ ...input, volume: nextVolume })
    if (key === "unit") setInput({ ...input, ...clearOtherSize })
    setSettings({ ...settings, [key]: value })
  }
  function select(key: keyof Settings, choices: Record<string, string>) {
    const labels = key === "room" || key === "solve"
    return (
      <select
        className={selectClass + (key === "flowUnit" ? " w-24 shrink-0" : "")}
        id={id + key}
        aria-label={m[key]}
        dir={labels ? undefined : "ltr"}
        value={settings[key]}
        onChange={(e) => changeSetting(key, e.target.value)}
      >
        {Object.entries(choices).map(([value, label]) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
    )
  }
  function field(k: Field) {
    const suffix =
      k === "flow" || k === "target" ? "" : unit + (k === "volume" ? "³" : "")
    return (
      <div key={k} className="grid min-w-0 content-between gap-2">
        <Label htmlFor={id + "-" + k} className="flex-wrap">
          {m[k]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <div className="flex gap-2">
          <Input
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            inputMode="decimal"
            id={id + "-" + k}
            value={input[k]}
            aria-invalid={invalid.includes(k)}
            aria-describedby={invalid.includes(k) ? id + "error" : undefined}
            onChange={(e) =>
              setInput({
                ...input,
                ...(k === known ? {} : clearOtherSize),
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {k === "flow" &&
            select(
              "flowUnit",
              Object.fromEntries(Object.keys(factors).map((u) => [u, u]))
            )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id + "solve"}>{m.solve}</Label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-11 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example(lang))
                  setSettings({ ...defaults, solve, room })
                } else
                  setInput({
                    length: "",
                    width: "",
                    height: "",
                    volume: "",
                    flow: "",
                    target: "",
                  })
                document.getElementById(id + "-" + size[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          {select("solve", { ach: "ACH", flow: m.flow })}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "room"}>{m.room}</Label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            {select("room", { dimensions: m.dimensions, volume: m.volume })}
            {select(
              "unit",
              room === "volume" ? { m: "m³", ft: "ft³" } : { m: "m", ft: "ft" }
            )}
          </div>
        </div>
        <div className={room === "dimensions" ? "grid grid-cols-3 gap-3" : ""}>
          {size.map(field)}
        </div>
        {field(known)}
        {invalid.length > 0 && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{title}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <output
          dir="ltr"
          className="text-3xl font-semibold tabular-nums"
          aria-label={title}
        >
          {primary ?? "—"}
        </output>
        {result ? (
          <dl className="grid gap-3 border-t pt-4 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium tabular-nums">
                  <bdi dir="ltr">{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          invalid.length === 0 && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
