import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  blank,
  example,
  calculate,
  display,
  metric,
  units,
  type Inputs,
} from "./cost"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"

export default function EvVsGasCostCalculator({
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
  const [unit, setUnit] = useState(metric)
  const { errors, result } = calculate(input, unit, lang)
  const diff = result?.difference
  const title = !diff
    ? m.title
    : diff.isZero()
      ? m.equal
      : diff.gt(0)
        ? m.evLess
        : m.gasLess
  const annual = diff && !diff.isZero() ? display(diff.abs(), lang) : ""
  const rows: [string, string][] = []
  if (result) {
    if (annual)
      rows.push([m.monthly, display(result.difference.abs().div(12), lang)])
    rows.push(
      [m.charging, display(result.charging, lang)],
      [m.gas, display(result.gas, lang)],
      [m.threshold, display(result.threshold, lang, 4)]
    )
  }
  const copy = [[title, annual], ...rows]
    .map(([label, value]) =>
      value
        ? label +
          ": " +
          (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
        : label
    )
    .join("\n")
  function field(key: keyof Inputs) {
    const fieldId = id + key
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={fieldId} className="block leading-snug">
          {m[key]}
        </Label>
        <div className="flex gap-2">
          <Input
            id={fieldId}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? fieldId + "error" : id + "hint"}
          />
          {key !== "rate" && (
            <select
              dir="ltr"
              className="h-11 w-32 shrink-0 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              aria-label={m[key] + " · " + m.unit}
              value={unit[key]}
              onChange={(e) => setUnit({ ...unit, [key]: e.target.value })}
            >
              {units[key].map((value) => (
                <option key={value} value={value}>
                  {key === "price" ? "/ " + value : value}
                </option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            id={fieldId + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        {field("distance")}
        <div className="grid gap-3 border-t pt-4">
          {field("electric")}
          {field("rate")}
        </div>
        <div className="grid gap-3 border-t pt-4">
          {field("fuel")}
          {field("price")}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setUnit(metric)
              setInput(example(lang))
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => setInput(blank)}
            disabled={!Object.values(input).some(Boolean)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {!Object.keys(errors).length && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{title}</h2>
            {annual && (
              <bdi
                className="justify-self-start text-3xl font-semibold"
                dir="ltr"
              >
                {annual}
              </bdi>
            )}
            {result ? (
              <dl className="grid gap-3">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t pt-3"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd dir="ltr" className="text-lg font-medium">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {result && (
            <ToolCopyButton
              className={action + " max-w-full justify-self-start"}
              variant="default"
              value={copy}
              key={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </section>
      )}
    </div>
  )
}
