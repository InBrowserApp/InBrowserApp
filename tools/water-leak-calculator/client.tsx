import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, examples, units, type Mode, type Unit } from "./leak"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 min-w-0 whitespace-normal py-1"
export default function WaterLeakCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [mode, setMode] = useState<Mode>("drips")
  const [samples, setSamples] = useState(examples)
  const [price, setPrice] = useState("")
  const [unit, setUnit] = useState<Unit>("m³")
  const sample = samples[mode]
  const count = mode === "drips"
  const empty =
    !sample.quantity.trim() && !sample.seconds.trim() && !price.trim()
  const { errors, result } = calculate(mode, sample, price, unit, lang)
  const quantityLabel = count ? m.count : m.amount + " (mL)"
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy =
    result && !errors.price
      ? [
          quantityLabel + " · " + sample.quantity.trim(),
          m.seconds + " · " + sample.seconds.trim(),
          ...(count ? [m.factor] : []),
          ...(price.trim()
            ? [m.price + " · " + isolate(price.trim() + " / " + unit)]
            : []),
          ...result.map((row) =>
            [
              m[row.period],
              isolate(row.liters),
              isolate(row.gallons),
              ...(row.cost ? [m.cost + " " + row.cost] : []),
            ].join(" · ")
          ),
        ].join("\n")
      : ""
  function field(key: "quantity" | "seconds" | "price") {
    const error = errors[key]
    const label = key === "quantity" ? quantityLabel : m[key]
    return (
      <div
        className={
          key === "price"
            ? "row-span-3 grid min-w-0 grid-rows-subgrid"
            : "grid min-w-0 gap-2"
        }
      >
        <Label htmlFor={id + key} className="self-end leading-snug">
          {label}
        </Label>
        <Input
          id={id + key}
          ref={key === "quantity" ? first : undefined}
          inputMode={key === "quantity" && count ? "numeric" : "decimal"}
          dir="ltr"
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={key === "price" ? price : sample[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (key === "price") setPrice(value)
            else setSamples({ ...samples, [mode]: { ...sample, [key]: value } })
          }}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "Error"}
            className="text-sm text-destructive"
          >
            {m[error]}
            {error === "number" && (
              <>
                {" "}
                {m.formatExample}{" "}
                <bdi dir="ltr">{(2.5).toLocaleString(lang)}</bdi>
              </>
            )}
          </p>
        )}
      </div>
    )
  }
  return (
    <div
      data-tool="water-leak-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4">
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
          {(["drips", "volume"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              variant={mode === k ? "default" : "ghost"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {count ? m.factor : m.collect}
        </p>
        {field("quantity")}
        {field("seconds")}
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,auto)] gap-x-3 gap-y-2">
          {field("price")}
          <label className="row-span-3 grid max-w-36 min-w-0 grid-rows-subgrid text-sm leading-snug font-medium">
            {m.per}
            <select
              dir="ltr"
              className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              {Object.keys(units).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="min-w-36 flex-1 text-sm text-muted-foreground">
            {m.rateHint}
          </p>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setSamples({
                ...samples,
                [mode]: empty ? examples[mode] : { quantity: "", seconds: "" },
              })
              setPrice("")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">{m.loss}</h2>
        <div aria-live="polite">
          {result ? (
            <dl className="grid min-w-0 divide-y">
              {result.map(({ period, liters, gallons, cost }) => (
                <div
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 first:pt-0 last:pb-0"
                  key={period}
                >
                  <dt className="font-medium">{m[period]}</dt>
                  <dd className="ms-auto grid min-w-0 gap-1 text-end tabular-nums">
                    <span className="text-xl font-semibold">
                      <bdi dir="ltr">{liters}</bdi>
                    </span>
                    <span className="text-sm text-muted-foreground">
                      <bdi dir="ltr">{gallons}</bdi>
                    </span>
                    {cost && (
                      <span>
                        {m.cost}{" "}
                        <bdi dir="ltr" className="font-semibold">
                          {cost}
                        </bdi>
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          className={action}
          value={copy}
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
