/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import type Decimal from "decimal.js"
import { calculate, example, type Inputs } from "./core/eoq"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function EOQCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { invalid, result } = calculate(input, lang)
  function format(value: Decimal, cost = false) {
    const digits = value.lt(0.01)
      ? { maximumSignificantDigits: 4 }
      : { maximumFractionDigits: 2, minimumFractionDigits: cost ? 2 : 0 }
    return new Intl.NumberFormat(lang, digits).format(
      value.toFixed() as `${number}`
    )
  }
  const rows = result
    ? ([
        [m.quantity, format(result.quantity)],
        ...(input.pack.trim()
          ? [[m.packs, format(result.packs)] as const]
          : []),
        [m.ideal, format(result.ideal)],
        [m.orders, format(result.orders)],
        [m.average, format(result.average)],
        [m.orderCost, format(result.orderCost, true)],
        [m.holdCost, format(result.holdCost, true)],
        [m.total, format(result.total, true)],
      ] as const)
    : []
  const copy = rows
    .map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function field(key: keyof Inputs) {
    const error = id + key + "Error"
    const optional = key === "pack"
    return (
      <div className="grid gap-2">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          name={key}
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          inputMode={optional ? "numeric" : "decimal"}
          required={!optional}
          autoComplete="off"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={invalid[key]}
          aria-describedby={invalid[key] ? error : undefined}
        />
        {invalid[key] && (
          <p role="alert" id={error} className="text-sm text-destructive">
            {optional ? m.whole : m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("demand")}
        {field("ordering")}
        {field("holding")}
        {field("pack")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => setInput(example)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel} hidden={Object.values(invalid).some(Boolean)}>
        <div className={bar}>
          <h2 className="font-medium">{m.quantity}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="tabular-nums">
          {rows[0] ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{rows[0][1]}</bdi>
              </strong>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd
                      dir="ltr"
                      className={
                        label === m.total
                          ? "text-lg font-semibold"
                          : "font-medium"
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
