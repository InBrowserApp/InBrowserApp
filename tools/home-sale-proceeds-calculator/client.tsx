/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./sale"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

const blank = {
  price: "",
  payoff: "",
  rate: "",
  costs: "",
  credits: "",
  target: "",
}
export default function HomeSaleProceedsCalculator({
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
  const hints: Partial<Record<Field, string>> = {
    price: m.hint,
    costs: m.costsHint,
    target: m.targetHint,
  }
  function field(key: Field) {
    const error = errors[key]
    const help = error ? m[error] : hints[key]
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
          inputMode="decimal"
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
  // Preserve fractional commissions so deductions and proceeds reconcile.
  const money = new Intl.NumberFormat(lang, { maximumFractionDigits: 40 })
  function format(n: Decimal) {
    return money.format(n.toString() as `${number}`)
  }
  const net = result?.net
  const minimumLabel = result?.target?.gt(0) ? m.minimum : m.cover
  const title = net?.lt(0) ? m.shortfall : net ? m.net : minimumLabel
  const amount = net?.abs() ?? result?.minimum
  const rows: [string, string][] = []
  if (result) {
    for (const key of ["payoff", "fee", "costs", "credits", "total"] as const) {
      const value = result[key]
      if (value.gt(0)) rows.push([m[key], format(value)])
    }
    if (net && result.minimum) rows.push([minimumLabel, format(result.minimum)])
  }
  const copy = amount
    ? [
        ...(["price", "rate", "target"] as const)
          .filter((k) => input[k].trim() && !errors[k])
          .map((k) => [m[k], input[k].trim()]),
        [title, format(amount)],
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
        {field("price")}
        {field("payoff")}
        {field("rate")}
        {field("costs")}
        {field("credits")}
        <div className="border-t pt-4">{field("target")}</div>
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
      {(amount || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{amount ? title : m.net}</h2>
            {amount ? (
              <>
                <strong
                  className={
                    net?.lt(0) ? "text-3xl text-destructive" : "text-3xl"
                  }
                >
                  <bdi>{format(amount)}</bdi>
                </strong>
                {rows.length > 0 && (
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
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {amount && (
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
