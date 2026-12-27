/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./landed"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

const blank = {
  quantity: "",
  price: "",
  lost: "",
  freight: "",
  duty: "",
  other: "",
}
export default function LandedCostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(blank)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const help = error ? m[error] : key === "lost" ? m.lostHint : undefined
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={
            key === "quantity" || key === "lost" ? "numeric" : "decimal"
          }
          onFocus={(e) => e.currentTarget.select()}
          value={input[key]}
          onChange={(e) => set({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={help ? id + key + "help" : undefined}
        />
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
  function format(n: Decimal, percent = false) {
    return new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      // Keep small import charges visible even for low-value components.
      maximumFractionDigits: Math.max(4, 5 - n.e) - (percent ? 2 : 0),
    }).format(n.toString() as `${number}`)
  }
  const rows: [string, string][] = []
  if (result) {
    if (result.increase) rows.push([m.increase, format(result.increase, true)])
    if (result.before)
      rows.push(
        [m.before, format(result.before)],
        [m.available, format(result.available)]
      )
    for (const key of ["goods", "fees", "total"] as const)
      rows.push([m[key], format(result[key])])
  }
  const copy = result
    ? [
        ...(Object.keys(input) as Field[])
          .filter((k) => input[k].trim())
          .map((k) => [m[k], input[k].trim()]),
        [m.unit, format(result.unit)],
        ...rows,
      ]
        .map(
          ([label, v]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("quantity")}
        {field("price")}
        {field("lost")}
        <div className="grid min-w-0 gap-4 border-t pt-4">
          <div className="grid gap-1">
            <h2 className="font-semibold">{m.charges}</h2>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          </div>
          {field("freight")}
          {field("duty")}
          {field("other")}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => set(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!Object.values(input).some(Boolean)}
            onClick={() => set(blank)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{m.unit}</h2>
            {result ? (
              <>
                <strong className="text-3xl">
                  <bdi>{format(result.unit)}</bdi>
                </strong>
                <dl className="grid gap-3">
                  {rows.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 last:border-t last:pt-3"
                    >
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd className="text-lg font-medium">
                        <bdi>{v}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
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
