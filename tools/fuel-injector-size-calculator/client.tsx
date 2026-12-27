import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  switchUnit,
  units,
  type Quantity,
  type Target,
  type Values,
} from "./core/injector"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
const defaults = { power: 0, flow: 0, bsfc: 0 }
export default function FuelInjectorSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [target, setTarget] = useState<Target>("size")
  const [input, setInput] = useState(() => example(lang))
  const [selected, setSelected] = useState(defaults)
  // Keep the last entered quantities independent of rounded display conversions.
  const [entered, setEntered] = useState(defaults)
  const { result, invalid } = calculate(input, entered, target, lang)
  function display(key: Quantity) {
    return selected[key] === entered[key]
      ? input[key]
      : switchUnit(input, key, selected[key], lang)
  }
  const sizing = target === "size"
  const n = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  }).format
  const heading = sizing ? m.resultFlow : m.resultPower
  const primary =
    result && (sizing ? n(result.cc) + " cc/min" : n(result.hp) + " hp")
  const secondary =
    result && (sizing ? n(result.lb) + " lb/h" : n(result.kw) + " kW")
  const total =
    result && n(result.total) + " lb/h · " + n(result.liters) + " L/h"
  const summary = result
    ? [
        heading,
        "\u2066" + primary + " · " + secondary + "\u2069",
        m.total,
        "\u2066" + total + "\u2069",
        m.note,
      ].join("\n")
    : ""
  function field(key: keyof Values, suffix?: string) {
    const error = invalid[key]
    const quantity = key === "power" || key === "flow" || key === "bsfc"
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            dir="ltr"
            inputMode={key === "count" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 md:text-base"
            required
            value={quantity ? display(key) : input[key]}
            onChange={(e) => {
              const next = { ...input, [key]: e.target.value }
              if (quantity) setEntered({ ...entered, [key]: selected[key] })
              if (key === "density" && entered.flow !== selected.flow) {
                // Hold the displayed rating fixed when its conversion factor changes.
                next.flow = display("flow")
                setEntered({ ...entered, flow: selected.flow })
              }
              setInput(next)
            }}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "Error" : undefined}
          />
          {quantity && unit(key)}
        </div>
        {error && (
          <p
            id={id + key + "Error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function unit(key: Quantity) {
    return (
      <select
        dir="ltr"
        aria-label={m[key] + " · " + m.unit}
        className="h-11 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
        value={selected[key]}
        disabled={
          key === "flow" && (!input.density.trim() || !!invalid.density)
        }
        onChange={(e) => {
          const next = Number(e.target.value)
          setSelected({ ...selected, [key]: next })
        }}
      >
        {units[key].map((u, i) => (
          <option key={u} value={i}>
            {u}
          </option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div
          role="group"
          aria-label={m.target}
          className="flex gap-1 rounded-lg bg-muted p-1 sm:grid sm:grid-cols-2"
        >
          {(["size", "capacity"] as const).map((key) => (
            <Button
              key={key}
              aria-pressed={key === target}
              variant={key === target ? "default" : "ghost"}
              className="h-auto min-h-11 min-w-0 flex-auto whitespace-normal"
              onClick={() => setTarget(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {field(sizing ? "power" : "flow")}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-y-1.5 sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
          {field("count")}
          {field("duty", "%")}
        </div>
        {field("bsfc")}
        {field("density", "kg/L")}
        <Button
          variant="outline"
          className="h-11 justify-self-start"
          onClick={() => {
            setInput(example(lang))
            setEntered(defaults)
            setSelected(defaults)
            setTarget("size")
          }}
        >
          <RotateCcw aria-hidden />
          {m.reset}
        </Button>
      </div>
      <div className={panel + " bg-muted/30"}>
        <h2 className="font-semibold">{heading}</h2>
        <div role="status" className="grid gap-4 tabular-nums">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <strong className="text-2xl font-semibold">
                  <bdi dir="ltr">{primary}</bdi>
                </strong>
                <bdi dir="ltr" className="text-muted-foreground">
                  {secondary}
                </bdi>
              </div>
              <div className="grid gap-1 border-t pt-4">
                <h3 className="text-sm text-muted-foreground">{m.total}</h3>
                <bdi dir="ltr" className="font-medium">
                  {total}
                </bdi>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={summary}
          value={summary}
          variant="default"
          size="default"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
