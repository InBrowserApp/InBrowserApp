/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import Decimal from "decimal.js"
import { calculate, example, type Field } from "./yarn"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

const pair = "grid grid-cols-2 gap-x-3 gap-y-1.5"
const group = "grid min-w-0 gap-3 border-t pt-4"
const blank = {
  width: "",
  height: "",
  weight: "",
  wide: "",
  long: "",
  extra: "",
  ball: "",
  length: "",
}
export default function YarnCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [unit, setUnit] = useState("m")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-1.5">
        <Label htmlFor={id + key} className="block self-end leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-1">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            className="h-11 min-w-0 tabular-nums md:text-base"
            onFocus={(e) => e.currentTarget.select()}
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {key === "length" && (
            <select
              aria-label={m.unit}
              dir="ltr"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="h-11 shrink-0 rounded-lg border border-input bg-background px-1 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            >
              <option>m</option>
              <option>yd</option>
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  function measure(
    n: Decimal,
    suffix = "g",
    rounding: Decimal.Rounding = Decimal.ROUND_HALF_UP
  ) {
    const text =
      n.gt(0) && n.lt("0.01")
        ? "< " + format(0.01)
        : format(n.toDecimalPlaces(2, rounding).toString() as `${number}`)
    return text + " " + suffix
  }
  const rows: [string, string][] = []
  if (result) {
    if (result.base) rows.push([m.base, measure(result.base)])
    if (result.distance) rows.push([m.distance, measure(result.distance, unit)])
    if (result.skeins)
      rows.push([m.skeins, format(result.skeins.toString() as `${number}`)])
    if (result.left)
      rows.push([m.left, measure(result.left, "g", Decimal.ROUND_FLOOR)])
  }
  // Avoid showing an exact multiple of the skein weight when a little more is needed.
  const planned = result ? measure(result.planned, "g", Decimal.ROUND_CEIL) : ""
  const copy = result
    ? [[m.planned, planned], ...rows]
        .map(
          ([k, v]) =>
            k +
            ": " +
            (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid min-w-0 gap-3">
          <h2 className="font-semibold">{m.swatch}</h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <div className={pair}>
            {field("width")}
            {field("height")}
          </div>
          <div className="grid gap-1.5">{field("weight")}</div>
        </div>
        <div className={group}>
          <h2 className="font-semibold">{m.project}</h2>
          <div className={pair}>
            {field("wide")}
            {field("long")}
          </div>
          <div className="grid gap-1.5">{field("extra")}</div>
        </div>
        <div className={group}>
          <h2 className="font-semibold">{m.label}</h2>
          <div className={pair}>
            {field("ball")}
            {field("length")}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              set(example)
              setUnit("m")
            }}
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
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <h2 className="font-medium">{m.planned}</h2>
          {result ? (
            <>
              <strong className="text-3xl">
                <bdi dir="ltr">{planned}</bdi>
              </strong>
              {rows.length > 0 && (
                <dl className="grid gap-3">
                  {rows.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                    >
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd
                        className={
                          k === m.skeins
                            ? "text-xl font-bold"
                            : "text-lg font-medium"
                        }
                      >
                        <bdi dir="ltr">{v}</bdi>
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
    </div>
  )
}
