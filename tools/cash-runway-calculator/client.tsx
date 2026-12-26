import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, type Inputs } from "./runway"
import type english from "./messages/en.json"
export type Messages = typeof english

const initial = { cash: "", inflow: "", spend: "", target: "12" }
const example = {
  cash: "120000",
  inflow: "10000",
  spend: "25000",
  target: "12",
}
const action = "h-auto min-h-10 whitespace-normal"

export default function CashRunwayCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState<Inputs>(initial)
  const { errors, result } = calculate(inputs, lang)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const rows: [string, string][] = []
  if (result) {
    const { burn, plan } = result
    rows.push([burn < 0 ? m.surplus : m.burn, format(Math.abs(burn) / 100)])
    if (plan) {
      rows.push(
        [m.target, format(plan.target)],
        [m.limit, format(plan.limit / 100)],
        [
          plan.difference < 0 ? m.cut : m.room,
          format(Math.abs(plan.difference) / 100),
        ]
      )
    }
  }
  const headline =
    result && (result.runway ?? (result.burn < 0 ? m.growing : m.steady))
  const copiedRunway =
    result?.runway && (lang === "ar" || lang === "he")
      ? "\u2066" + result.runway + "\u2069"
      : headline
  const summary = [[m.runway, copiedRunway], ...rows]
    .map(([label, value]) => label + ": " + value)
    .join("\n")
  function field(key: keyof Inputs) {
    const fieldId = id + key
    const months = key === "target"
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={fieldId} className="block leading-snug">
          {m[key]}
        </Label>
        <Input
          dir="ltr"
          autoComplete="off"
          id={fieldId}
          className="h-11 md:text-base"
          inputMode={months ? "numeric" : "decimal"}
          value={inputs[key]}
          aria-invalid={!!errors[key]}
          aria-describedby={
            errors[key] ? fieldId + "error" : months ? undefined : id + "hint"
          }
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        {errors[key] && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={fieldId + "error"}
          >
            {months ? m.targetError : m.moneyError}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        {field("cash")}
        <div className="grid gap-x-3 gap-y-4 min-[360px]:grid-cols-2 min-[360px]:gap-y-2 min-[360px]:[&>div]:row-span-3 min-[360px]:[&>div]:grid-rows-subgrid">
          {field("inflow")}
          {field("spend")}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {field("target")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInputs(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setInputs(initial)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          <h2 className="font-medium">{m.runway}</h2>
          {result ? (
            <>
              <strong dir={result.runway ? "ltr" : "auto"} className="text-3xl">
                {headline}
              </strong>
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
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            className={action + " max-w-full justify-self-start"}
            variant="default"
            key={summary}
            value={summary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
