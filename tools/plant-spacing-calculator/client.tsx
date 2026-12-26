import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  units,
  type Inputs,
  type Unit,
} from "./core/spacing"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank: Inputs = {
  length: { text: "", unit: "m" },
  width: { text: "", unit: "m" },
  plant: { text: "", unit: "cm" },
  row: { text: "", unit: "cm" },
}
const example: Inputs = {
  length: { text: "2", unit: "m" },
  width: { text: "120", unit: "cm" },
  plant: { text: "30", unit: "cm" },
  row: { text: "40", unit: "cm" },
}
const details = ["perRow", "rows", "end", "side"] as const
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function PlantSpacingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(blank)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const entered = { ...blank }
    for (const key of fields) {
      const text = node.querySelector<HTMLInputElement>(
        'input[name="' + key + '"]'
      )!.value
      const unit = node.querySelector<HTMLSelectElement>(
        'select[name="' + key + '"]'
      )!.value as Unit
      entered[key] = { text, unit }
    }
    setInput(entered)
  }, [])
  const { result, errors, diagram, empty } = calculate(input, lang)
  function line(label: string, value: string) {
    return (
      label +
      ": " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy = result
    ? [
        ...fields.map((key) => {
          const { text, unit } =
            key === "row" && !input.row.text.trim() ? input.plant : input[key]
          return line(m[key], text.trim() + " " + unit)
        }),
        ...(["total", ...details] as const).map((key) =>
          line(m[key], result[key])
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div ref={hydrate} className="grid gap-3">
          {fields.map((key) => {
            const field = input[key]
            const error = errors.has(key)
            return (
              <div key={key} className="grid min-w-0 gap-1.5">
                <Label className="leading-snug" htmlFor={id + key}>
                  {m[key]}
                </Label>
                <div className="flex min-w-0 gap-2">
                  <Input
                    id={id + key}
                    name={key}
                    ref={key === "length" ? first : undefined}
                    dir="ltr"
                    autoComplete="off"
                    inputMode="decimal"
                    required={key !== "row"}
                    className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                    value={field.text}
                    onChange={(e) =>
                      setInput({
                        ...input,
                        [key]: { ...field, text: e.target.value },
                      })
                    }
                    aria-invalid={error}
                    aria-describedby={id + (error ? key + "Error" : "hint")}
                  />
                  <select
                    className="h-11 w-20 shrink-0 rounded-md border border-input bg-background px-2"
                    name={key}
                    dir="ltr"
                    aria-label={m[key] + " · " + m.unit}
                    value={field.unit}
                    onChange={(e) =>
                      setInput({
                        ...input,
                        [key]: { ...field, unit: e.target.value as Unit },
                      })
                    }
                  >
                    {units.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </div>
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-destructive"
                    id={id + key + "Error"}
                  >
                    {m.invalid}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!input.length.text && !input.width.text}
            onClick={() =>
              setInput({ ...input, length: input.width, width: input.length })
            }
          >
            {m.swap}
          </Button>
          <Button
            className={action}
            variant="secondary"
            onClick={() => setInput(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!fields.some((k) => input[k].text)}
            onClick={() => {
              const cleared = { ...input }
              for (const key of fields)
                cleared[key] = { ...input[key], text: "" }
              setInput(cleared)
              first.current?.focus()
            }}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.total}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              className={action}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="@container grid gap-2 tabular-nums">
          <div>
            <span className="sr-only">{m.total} </span>
            <bdi
              dir="ltr"
              className={
                result && result.total.length > 12
                  ? "text-[clamp(1rem,7cqi,1.875rem)] font-semibold"
                  : "text-3xl font-semibold"
              }
            >
              {result?.total ?? (empty ? "0" : "—")}
            </bdi>
          </div>
          {!result && !errors.size && (
            <p className="text-sm text-muted-foreground">
              {empty ? m.none : m.empty}
            </p>
          )}
        </div>
        {result && (
          <>
            <dl className="divide-y text-sm tabular-nums">
              {details.map((key) => (
                <div
                  key={key}
                  className="flex items-baseline justify-between gap-x-3 py-1.5"
                >
                  <dt className="text-muted-foreground">{m[key]}</dt>
                  <dd className="max-w-[60%] shrink-0 font-medium" dir="ltr">
                    {result[key]}
                  </dd>
                </div>
              ))}
            </dl>
            {diagram ? (
              <figure className="grid gap-2">
                <svg
                  role="img"
                  aria-label={m.layout}
                  viewBox={`0 0 ${diagram.width} ${diagram.height}`}
                  className="h-44 w-full"
                >
                  <rect
                    width={diagram.width}
                    height={diagram.height}
                    fill="currentColor"
                    fillOpacity="0.05"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                  {Array.from({ length: diagram.count }, (_, i) => (
                    <circle
                      key={i}
                      cx={diagram.x + (i % diagram.columns) * diagram.dx}
                      cy={
                        diagram.y + Math.floor(i / diagram.columns) * diagram.dy
                      }
                      r={diagram.radius}
                      className="fill-emerald-700 dark:fill-emerald-400"
                    />
                  ))}
                </svg>
                <figcaption className="text-sm text-muted-foreground">
                  {m.caption}
                </figcaption>
              </figure>
            ) : (
              <p className="text-sm text-muted-foreground">{m.dense}</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
