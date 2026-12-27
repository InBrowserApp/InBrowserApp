import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import { Results } from "./results"
import {
  calculate,
  example,
  keys,
  counts,
  type Field,
  type Unit,
} from "./core/layout"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function WallPanelingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const result = calculate(input, lang)
  const { invalid, range, value } = result
  function field(key: Field, unit: Unit) {
    const error = invalid.includes(key) && input[key].unit === unit
    return (
      <div className="relative min-w-0">
        <Input
          value={value(key, unit)}
          aria-label={m[key] + " (" + unit + ")"}
          dir="ltr"
          autoComplete="off"
          inputMode={unit === "mm" ? "decimal" : "text"}
          className="h-11 pr-11 tabular-nums md:text-base"
          aria-invalid={error}
          aria-describedby={id + (error ? key : "hint")}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: {
                unit,
                text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground"
        >
          {unit}
        </span>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <fieldset disabled={!ready} className={card + " @container"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.measurements}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => setInput({ ...example })}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {keys.map((key) => (
          <div
            key={key}
            role="group"
            aria-label={m[key]}
            className="grid min-w-0 gap-2"
          >
            <span className="text-sm font-medium">{m[key]}</span>
            <div className="grid min-w-0 gap-2 @min-[17rem]:grid-cols-2">
              {field(key, "mm")}
              {field(key, "in")}
            </div>
            {invalid.includes(key) && (
              <p
                role="alert"
                id={id + key}
                className="text-sm text-red-700 dark:text-red-400"
              >
                {m.invalid}
              </p>
            )}
          </div>
        ))}

        <div className="grid grid-cols-2 items-end gap-2">
          {counts.map((k) => (
            <div key={k} className="grid gap-2">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Input
                id={id + k}
                inputMode="numeric"
                autoComplete="off"
                dir="ltr"
                className="h-11 md:text-base"
                value={input[k]}
                aria-invalid={range.includes(k)}
                aria-describedby={range.includes(k) ? id + "range" : undefined}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
            </div>
          ))}
        </div>
        {range.length > 0 && (
          <p
            role="alert"
            id={id + "range"}
            className="text-sm text-destructive"
          >
            {m.range}
          </p>
        )}
        <fieldset className="grid min-w-0">
          <legend className="text-sm font-medium">{m.join}</legend>
          {(["horizontal", "vertical"] as const).map((join) => (
            <label
              key={join}
              className="flex min-h-11 items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name={id + "join"}
                className="size-4 shrink-0 accent-primary"
                checked={input.join === join}
                onChange={() => setInput({ ...input, join })}
              />
              {m[join]}
            </label>
          ))}
        </fieldset>
        {result.kind !== "valid" && !invalid.length && !range.length && (
          <p
            role={result.kind === "empty" ? "status" : "alert"}
            className={
              result.kind === "empty"
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {m[result.kind]}
          </p>
        )}
      </fieldset>
      {result.kind === "valid" && (
        <Results plan={result} m={m} lang={lang} ready={ready} />
      )}
    </div>
  )
}
