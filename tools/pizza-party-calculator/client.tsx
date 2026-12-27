/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, initial, example, type Field } from "./order"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

const pair =
  "grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
export default function PizzaPartyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const help = error ? m[error] : key === "cut" ? m.hint : undefined
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={
            key === "adults" || key === "kids" || key === "cut"
              ? "numeric"
              : "decimal"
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
  function format(n: Decimal, average = false) {
    return new Intl.NumberFormat(lang, {
      maximumFractionDigits: average ? Math.max(2, 1 - n.e) : 12,
    }).format(n.toString() as `${number}`)
  }
  const rows: [keyof Messages, string][] = []
  if (result) {
    for (const key of [
      "people",
      "ordered",
      "needed",
      "spare",
      "total",
      "average",
    ] as const) {
      const n = result[key]
      if (n) rows.push([key, format(n, key === "average")])
    }
  }
  const copy = result
    ? (
        [
          ["pizzas", format(result.pizzas)],
          ["cut", input.cut.trim()],
          ...rows,
        ] as const
      )
        .map(
          ([k, v]) =>
            m[k] +
            ": " +
            (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={pair}>
          {field("adults")}
          {field("adultSlices")}
        </div>
        <div className={pair}>
          {field("kids")}
          {field("kidSlices")}
        </div>
        <div className="grid gap-4 border-t pt-4">
          {field("cut")}
          {field("price")}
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
            disabled={input === initial}
            onClick={() => set(initial)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{m.pizzas}</h2>
            {result ? (
              <>
                <strong className="text-3xl">
                  <bdi>{format(result.pizzas)}</bdi>
                </strong>
                <div
                  aria-hidden="true"
                  className="flex h-3 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-600"
                >
                  <div
                    className="bg-orange-600 dark:bg-orange-400"
                    style={{
                      width:
                        result.needed
                          .div(result.ordered)
                          .times(100)
                          .toNumber() + "%",
                    }}
                  />
                </div>
                <dl className="grid gap-3">
                  {rows.map(([k, v]) => (
                    <div
                      key={k}
                      className={
                        "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1" +
                        (k === "total" ? " border-t pt-3" : "")
                      }
                    >
                      <dt className="text-sm text-muted-foreground">
                        {(k === "needed" || k === "spare") && (
                          <span
                            aria-hidden="true"
                            className={
                              "me-2 inline-block size-2.5 rounded-full " +
                              (k === "needed"
                                ? "bg-orange-600 dark:bg-orange-400"
                                : "bg-slate-300 dark:bg-slate-600")
                            }
                          />
                        )}
                        {m[k]}
                      </dt>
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
