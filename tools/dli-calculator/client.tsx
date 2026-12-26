/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./dli"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const dli = "mol·m⁻²·d⁻¹"
const units = { ppfd: "µmol·m⁻²·s⁻¹", hours: "h", sun: dli, target: dli }

function duration(min: number, lang: string) {
  const h = Math.floor(min / 60),
    m = min % 60
  const unit = (n: number, name: string) =>
    new Intl.NumberFormat(lang, { style: "unit", unit: name }).format(n)
  return [h ? unit(h, "hour") : "", m ? unit(m, "minute") : ""]
    .filter(Boolean)
    .join(" ")
}

export default function DliCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const help = error ? m[error] : key === "ppfd" ? m.hint : ""
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
          {(key === "sun" || key === "target") && (
            <span className="text-muted-foreground"> ({m.optional})</span>
          )}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={id + key}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            onFocus={(e) => e.currentTarget.select()}
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={
              id + key + "unit" + (help ? " " + id + key + "help" : "")
            }
          />
          <span
            id={id + key + "unit"}
            dir="ltr"
            className="w-24 shrink-0 text-sm text-muted-foreground"
          >
            {units[key]}
          </span>
        </div>
        {help && (
          <p
            role={error ? "alert" : undefined}
            id={id + key + "help"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  const format = (n: Decimal) =>
    new Intl.NumberFormat(lang, {
      maximumFractionDigits: Math.max(2, 2 - n.e),
    }).format(n.toString() as `${number}`)
  const value = (n: Decimal, u = dli) => format(n) + " " + u
  const breakdown: [string, string][] = []
  const settings: [string, string][] = []
  const plan = result?.plan
  if (result?.sun.gt(0))
    breakdown.push([m.lamp, value(result.lamp)], [m.sun, value(result.sun)])
  if (plan?.minutes !== undefined)
    settings.push([m.duration, duration(plan.minutes, lang)])
  if (plan?.intensity !== undefined)
    settings.push([m.intensity, value(plan.intensity, units.ppfd)])
  const line = ([label, v]: [string, string]) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2068" + v + "\u2069" : v)
  const copy = result
    ? [
        line([m.total, value(result.total)]),
        line([m.ppfd, input.ppfd.trim() + " " + units.ppfd]),
        line([m.hours, input.hours.trim() + " " + units.hours]),
        ...breakdown.map(line),
        ...(plan && result.target
          ? [
              line([m.target, value(result.target)]),
              ...settings.map(line),
              m[plan.status],
            ]
          : []),
      ].join("\n")
    : ""
  function rows(values: [string, string][]) {
    return (
      <dl className="grid gap-3">
        {values.map(([key, v]) => (
          <div
            key={key}
            className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
          >
            <dt className="text-sm text-muted-foreground">{key}</dt>
            <dd className="font-medium">
              <bdi>{v}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("ppfd")}
        {field("hours")}
        <div className="grid gap-4 border-t pt-4">
          {field("sun")}
          {field("target")}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => set(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
            onClick={() => set({ ppfd: "", hours: "", sun: "", target: "" })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid gap-4 tabular-nums">
            <h2 className="font-medium">{m.total}</h2>
            {result ? (
              <>
                <div
                  dir="ltr"
                  className="flex flex-wrap items-baseline gap-2 justify-self-start"
                >
                  <strong className="text-3xl">{format(result.total)}</strong>
                  <span>{dli}</span>
                </div>
                {breakdown.length > 0 && rows(breakdown)}
                {plan && (
                  <div className="grid gap-3 border-t pt-4">
                    <h3 className="font-medium">{m.plan}</h3>
                    {settings.length > 0 && rows(settings)}
                    <p className="text-sm text-muted-foreground">
                      {m[plan.status]}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {result && (
            <ToolCopyButton
              key={copy}
              variant="default"
              className={action + " justify-self-start"}
              value={copy}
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
