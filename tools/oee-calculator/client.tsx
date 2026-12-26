/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./oee"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const segments = [
  ["productive", "bg-emerald-600 dark:bg-emerald-400"],
  ["downtime", "bg-slate-500 dark:bg-slate-400"],
  ["speed", "bg-amber-500"],
  ["defects", "bg-rose-500"],
] as const

export default function OEECalculator({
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
    const help = error
      ? m[error]
      : key === "planned"
        ? m.hint
        : key === "rejects"
          ? m.rejectHint
          : ""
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
            key === "total" || key === "rejects" ? "numeric" : "decimal"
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
  function format(
    value: Decimal,
    style: "decimal" | "percent" | "unit" = "decimal"
  ) {
    return new Intl.NumberFormat(lang, {
      style,
      unit: "minute",
      // A nonzero loss must remain visible even just below 100%.
      maximumFractionDigits: Math.max(
        2,
        -value.e,
        style === "percent" ? -value.minus(1).e - 2 : 0
      ),
    }).format(value.toString() as `${number}`)
  }
  const factors = ["availability", "performance", "quality"] as const
  const rows: [string, string, string?][] = []
  const losses: [string, string, string][] = []
  if (result) {
    for (const key of factors) {
      const n = result[key]
      rows.push([m[key], n ? format(n, "percent") : "—"])
    }
    rows.push(
      [m.run, format(result.run, "unit")],
      [m.good, format(result.good)]
    )
    for (const [key, color] of segments)
      losses.push([m[key], format(result.minutes[key], "unit"), color])
  }
  const note = result && !result.quality ? m.undefinedRatio : ""
  const copy = result
    ? [[m.score, format(result.score, "percent")], ...rows, ...losses]
        .map(
          ([label, value]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .concat(note ? [note] : [])
        .join("\n")
    : ""
  function list(items: typeof rows) {
    return (
      <dl className="grid gap-2">
        {items.map(([label, value, color]) => (
          <div
            key={label}
            className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
          >
            <dt className="text-sm text-muted-foreground">
              {color && (
                <span
                  aria-hidden="true"
                  className={"me-2 inline-block size-2.5 rounded-full " + color}
                />
              )}
              {label}
            </dt>
            <dd className="font-medium">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("planned")}
        {field("stop")}
        {field("cycle")}
        <div className="grid gap-4 border-t pt-4">
          {field("total")}
          {field("rejects")}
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
              set({ planned: "", stop: "", cycle: "", total: "", rejects: "" })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-3 tabular-nums">
            <h2 className="font-medium">{m.score}</h2>
            {result ? (
              <>
                <strong className="text-3xl">
                  {format(result.score, "percent")}
                </strong>
                {list(rows)}
                {note && (
                  <p className="text-sm text-muted-foreground">{note}</p>
                )}
                <h3 className="border-t pt-4 font-medium">{m.breakdown}</h3>
                <div
                  aria-hidden="true"
                  className="flex h-3 overflow-hidden rounded-full"
                >
                  {segments.map(([key, color]) => (
                    <span
                      key={key}
                      className={color}
                      style={{
                        width:
                          result.minutes[key]
                            .div(result.planned)
                            .times(100)
                            .toNumber() + "%",
                      }}
                    />
                  ))}
                </div>
                {list(losses)}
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
