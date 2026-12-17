import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  shapes,
  symbols,
  units,
  lengths,
  type Shape,
  type Dimensions,
  type Measurement,
} from "./core/area"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"

const measure = (
  text: string,
  unit: Measurement["unit"] = "m"
): Measurement => ({ text, unit })
const examples: Dimensions = {
  length: measure("4"),
  width: measure("350", "cm"),
  side: measure("3"),
  base: measure("6"),
  height: measure("3"),
  otherBase: measure("4"),
  diameter: measure("4"),
  horizontal: measure("6"),
  vertical: measure("4"),
}
export default function AreaCalculator({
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
  const [shape, setShape] = useState<Shape>("rectangle")

  const [input, setInput] = useState(examples)
  const { fields, errors, area } = calculate(shape, input, lang)
  const blank = fields.every((key) => !input[key].text.trim())

  const rows = area
    ? Object.entries(units).map(([unit, factor]) => {
        const n = area.div(factor).toSignificantDigits(12)
        const value = n.toNumber().toLocaleString(lang, {
          useGrouping: false,
          maximumSignificantDigits: 12,
          notation: n.e < -6 || n.e >= 15 ? "scientific" : "standard",
        })
        return {
          label: unit === "acre" ? m[unit] : unit,
          value,
        }
      })
    : []
  const copy = rows.map(({ label, value }) => value + " " + label).join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + "shape"} className="font-medium">
            {m.shape}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              const next = { ...input }
              for (const key of fields)
                next[key] = blank ? examples[key] : { ...input[key], text: "" }
              setInput(next)
              if (!blank) first.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <select
          id={id + "shape"}
          className={selectClass}
          value={shape}
          onChange={(e) => setShape(e.currentTarget.value as Shape)}
        >
          {(Object.keys(shapes) as Shape[]).map((k) => (
            <option key={k} value={k}>
              {m[k]}
            </option>
          ))}
        </select>
        <Diagram shape={shape} />
        {fields.map((key) => {
          const field = input[key]
          const invalid = errors.includes(key)
          function change(part: Partial<Measurement>) {
            setInput({ ...input, [key]: { ...field, ...part } })
          }
          return (
            <div className="grid min-w-0 gap-1.5 text-sm" key={key}>
              <label htmlFor={id + key} className="font-medium">
                {m[key]} <bdi>({symbols[key]})</bdi>
              </label>
              <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-2">
                <Input
                  ref={key === fields[0] ? first : undefined}
                  id={id + key}
                  value={field.text}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 tabular-nums md:text-base"
                  aria-invalid={invalid}
                  aria-describedby={invalid ? id + "error" : undefined}
                  onChange={(e) =>
                    change({
                      text: e.currentTarget.value,
                    })
                  }
                />
                <select
                  className={selectClass}
                  value={field.unit}
                  aria-label={m[key] + " · " + m.unit}
                  onChange={(e) =>
                    change({
                      unit: e.currentTarget.value as Measurement["unit"],
                    })
                  }
                >
                  {Object.keys(lengths).map((unit) => (
                    <option key={unit}>{unit}</option>
                  ))}
                </select>
              </div>
            </div>
          )
        })}
        {errors.length > 0 && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        {(fields.includes("height") || shape === "ellipse") && (
          <p className="text-sm text-muted-foreground">
            {shape === "ellipse" ? m.axes : m.altitude}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.area}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <div className="rounded-lg bg-muted p-4 text-center text-lg" dir="ltr">
          A = {shapes[shape].formula}
        </div>
        <div aria-live="polite">
          {!area ? (
            <p className="text-sm text-muted-foreground">
              {errors.length ? "—" : m.empty}
            </p>
          ) : (
            <dl className="divide-y">
              {rows.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 py-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    <bdi>{label}</bdi>
                  </dt>
                  <dd className="min-w-0 font-semibold tabular-nums" dir="ltr">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </div>
  )
}
