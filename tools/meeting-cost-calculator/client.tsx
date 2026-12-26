/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./meeting"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function MeetingCostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState({ ...example, meetings: "", shorter: "" })
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  const hints: Partial<Record<Field, string>> = {
    rate: m.rateHint,
    meetings: m.meetingsHint,
    shorter: m.shorterHint,
  }
  function field(key: Field) {
    const error = errors[key]
    const help = error ? m[error] : hints[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
          {(key === "meetings" || key === "shorter") && (
            <span className="text-muted-foreground"> ({m.optional})</span>
          )}
        </Label>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={
            key === "people" || key === "meetings" ? "numeric" : "decimal"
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
  function format(n: Decimal) {
    return new Intl.NumberFormat(lang, {
      maximumFractionDigits: Math.max(2, 1 - n.e),
    }).format(n.toString() as `${number}`)
  }
  type Key = keyof NonNullable<typeof result>
  const current = ["hours", "seriesCost", "seriesHours"] as const
  const comparison = ["newCost", "savedHours", "savedCost"] as const
  function list(keys: readonly Key[]) {
    return (
      <dl className="grid gap-3">
        {keys.map((key) => {
          const n = result?.[key]
          return (
            n && (
              <div
                key={key}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
              >
                <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                <dd className="text-lg font-medium">
                  <bdi>{format(n)}</bdi>
                </dd>
              </div>
            )
          )
        })}
      </dl>
    )
  }
  const line = (label: string, v: string) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
  const copy = result
    ? [
        ...(["people", "rate", "minutes", "meetings", "shorter"] as const)
          .filter(
            (k) =>
              input[k].trim() &&
              !errors[k] &&
              (k !== "shorter" || result.newCost)
          )
          .map((k) => line(m[k], input[k].trim())),
        ...(["cost", ...current, ...comparison] as const).flatMap((k) =>
          result[k] ? [line(m[k], format(result[k]))] : []
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("people")}
        {field("rate")}
        {field("minutes")}
        <div className="grid gap-4 border-t pt-4">
          {field("meetings")}
          {field("shorter")}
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
            onClick={() =>
              set({
                people: "",
                rate: "",
                minutes: "",
                meetings: "",
                shorter: "",
              })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{m.cost}</h2>
            {result ? (
              <>
                <strong className="text-3xl">{format(result.cost)}</strong>
                {list(current)}
                {result.newCost && (
                  <div className="grid gap-3 border-t pt-4">
                    <h3 className="font-medium">{m.comparison}</h3>
                    {list(comparison)}
                    <p className="text-sm text-muted-foreground">{m.note}</p>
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
