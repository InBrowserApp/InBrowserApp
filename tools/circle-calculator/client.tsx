import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Field } from "./core/circle"
import type english from "./messages/en.json"

export type Messages = typeof english
const symbols = { radius: "r", diameter: "d", circumference: "C", area: "A" }
const example = { field: "diameter", text: "80", unit: "cm" } as const
const selectClass =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"

export default function CircleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState<{
    field: Field
    text: string
    unit: string
  }>(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { field, text, unit } = input
  const blank = !text.trim()
  const result = calculate(field, text, lang)
  const invalid = !blank && !result
  const options = { maximumSignificantDigits: 12, useGrouping: false }
  const normal = new Intl.NumberFormat(lang, options)
  const scientific = new Intl.NumberFormat(lang, {
    ...options,
    notation: "scientific",
  })
  const formulas = {
    radius: {
      radius: "r",
      diameter: "r = d / 2",
      circumference: "r = C / (2π)",
      area: "r = √(A / π)",
    }[field],
    diameter: "d = 2r",
    circumference: "C = 2πr",
    area: "A = πr²",
  }
  function suffix(key: Field) {
    return unit && (key === "area" ? unit + "²" : unit)
  }
  const rows = fields.map((key) => {
    const n = result?.[key].toSignificantDigits(12)
    const value = n
      ? (n.e < -6 || n.e >= 15 ? scientific : normal).format(n.toNumber()) +
        (unit ? " " + suffix(key) : "")
      : "—"
    return { key, value }
  })
  const copy = result
    ? rows.map(({ key, value }) => m[key] + ": " + value).join("\n")
    : ""
  const highlight = "text-indigo-600 dark:text-indigo-400"
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "known"} className="text-base">
            {m.known}
          </Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              setInput(blank ? example : { ...input, text: "" })
              ref.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <select
          className={selectClass}
          id={id + "known"}
          value={field}
          onChange={(e) =>
            setInput({ ...input, field: e.currentTarget.value as Field })
          }
        >
          {fields.map((k) => (
            <option key={k} value={k}>
              {m[k]}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-[1fr_minmax(5rem,36%)] gap-3">
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
            <Label htmlFor={id + "value"}>
              {m[field]} ({symbols[field]})
            </Label>
            <Input
              id={id + "value"}
              ref={ref}
              inputMode="decimal"
              dir="ltr"
              autoComplete="off"
              className="h-11 tabular-nums md:text-base"
              value={text}
              placeholder="—"
              aria-invalid={invalid}
              aria-describedby={id + (invalid ? "error" : "hint")}
              onChange={(e) =>
                setInput({ ...input, text: e.currentTarget.value })
              }
            />
          </div>
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
            <Label htmlFor={id + "unit"}>{m.unit}</Label>
            <select
              className={selectClass}
              id={id + "unit"}
              value={unit}
              onChange={(e) =>
                setInput({ ...input, unit: e.currentTarget.value })
              }
            >
              <option value="">{m.none}</option>
              {["mm", "cm", "m", "km", "in", "ft", "yd", "mi"].map((u) => (
                <option key={u} value={u}>
                  {u}
                  {field === "area" ? "²" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>
        {invalid && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <svg
          role="img"
          aria-label={m.diagram}
          viewBox="0 0 220 168"
          className="mx-auto w-full max-w-60 text-foreground [direction:ltr]"
        >
          <circle
            cx="110"
            cy="84"
            r="72"
            className={
              field === "area" || field === "circumference"
                ? highlight
                : "text-muted-foreground"
            }
            fill="currentColor"
            fillOpacity={field === "area" ? 0.2 : 0.05}
            stroke="currentColor"
            strokeWidth={field === "circumference" ? 4 : 2}
          />
          <g className={field === "diameter" ? highlight : ""}>
            <path
              d="M38 84H182"
              stroke="currentColor"
              strokeWidth={field === "diameter" ? 3 : 1.5}
            />
            <text x="70" y="76" fill="currentColor">
              d
            </text>
          </g>
          <g className={field === "radius" ? highlight : ""}>
            <path
              d="M110 84L153.2 26.4"
              stroke="currentColor"
              strokeWidth={field === "radius" ? 3 : 1.5}
            />
            <text x="116" y="53" fill="currentColor">
              r
            </text>
          </g>
          <circle cx="110" cy="84" r="3" fill="currentColor" />
          <text
            x="105"
            y="124"
            fill="currentColor"
            className={field === "area" ? highlight : ""}
          >
            A
          </text>
          <text
            x="181"
            y="50"
            fill="currentColor"
            className={field === "circumference" ? highlight : ""}
          >
            C
          </text>
        </svg>
      </fieldset>
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.results}</span>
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
        <dl aria-live="polite" className="divide-y">
          {rows.map(({ key, value }) => (
            <div
              key={key}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3"
            >
              <dt className="grid gap-1 text-sm">
                {m[key]}
                <span
                  dir="ltr"
                  className="font-mono text-xs text-muted-foreground"
                >
                  {key === field ? symbols[key] : formulas[key]}
                </span>
              </dt>
              <dd dir="ltr" className="font-medium tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.rounding}
        </p>
      </div>
    </div>
  )
}
