import { useId, useRef, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  calculate,
  categories,
  type HeightUnit,
  type WeightUnit,
} from "./core/bmi"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function BmiCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(blank)
  const [heightUnit, setHeight] = useState<HeightUnit>("cm")
  const [weightUnit, setWeight] = useState<WeightUnit>("kg")
  const { errors, result, showHeight, showWeight } = calculate(input, lang)
  const height = showHeight(heightUnit)
  const values = { ...height, weight: showWeight(weightUnit) }
  const empty = !values.height && !values.inches && !values.weight
  const feet = heightUnit === "ft"
  const split = (18.5).toLocaleString(lang)
  const ranges = {
    under: "< " + split,
    healthy: split + " ≤ " + m.index + " < 25",
    over: "25 ≤ " + m.index + " < 30",
    obesity: "≥ 30",
  }
  const copy = result
    ? [
        m.result + " \u2066" + result.value + " kg/m²\u2069",
        m.categories + " · " + m[result.category],
        m.note,
      ].join("\n")
    : ""
  function field(key: "height" | "inches" | "weight") {
    const label = key === "height" && feet ? "feet" : key
    const unit =
      key === "weight" ? weightUnit : key === "height" ? heightUnit : "in"
    const err = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[label]}{" "}
          <bdi dir="ltr" className="sr-only">
            ({unit})
          </bdi>
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            ref={key === "height" ? first : undefined}
            inputMode={label === "feet" ? "numeric" : "decimal"}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 font-mono md:text-base"
            value={values[key]}
            aria-invalid={!!err}
            aria-describedby={err ? id + key + "error" : undefined}
            onChange={(e) =>
              set(
                key === "weight"
                  ? { ...input, weight: e.currentTarget.value, weightUnit }
                  : {
                      ...input,
                      ...height,
                      [key]: e.currentTarget.value,
                      heightUnit,
                    }
              )
            }
          />
          {key !== "inches" && (
            <select
              dir="ltr"
              aria-label={key === "weight" ? m.weightUnit : m.heightUnit}
              className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              value={unit}
              onChange={(e) => {
                const next = e.currentTarget.value
                if (key === "weight") {
                  if (errors.weight) set({ ...input, weight: "" })
                  setWeight(next as WeightUnit)
                } else {
                  if (errors.height || errors.inches || !height.height)
                    set({ ...input, height: "", inches: "" })
                  setHeight(next as HeightUnit)
                }
              }}
            >
              {key === "weight" ? (
                <>
                  <option>kg</option>
                  <option>lb</option>
                </>
              ) : (
                <>
                  <option>cm</option>
                  <option>m</option>
                  <option value="ft">ft + in</option>
                </>
              )}
            </select>
          )}
        </div>
        {err && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[err]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("height")}
        {feet && field("inches")}
        {field("weight")}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="rounded-lg bg-muted p-4 text-center">
          {result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result.value} <span className="text-base">kg/m²</span>
              </bdi>
              <span className="mt-1 block text-sm font-medium">
                {" "}
                {m[result.category]}
              </span>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <div className="grid gap-2">
          <h3 className="text-sm font-medium">{m.categories}</h3>
          <dl className="text-sm">
            {categories.map((k) => (
              <div
                key={k}
                className={
                  "flex flex-wrap items-baseline justify-between gap-2 rounded-md px-2 py-2 " +
                  (result?.category === k
                    ? "bg-muted font-semibold"
                    : "text-muted-foreground")
                }
              >
                <dt>{m[k]}</dt>
                <dd dir="ltr" className="tabular-nums">
                  {ranges[k]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
