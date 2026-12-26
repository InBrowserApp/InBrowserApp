import { useId, useState, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  initial,
  convert,
  editNumber,
  type Unit,
  type Measure,
  type Field,
} from "./core/layout"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function BoltCircleCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const [unit, setUnit] = useState<Unit>("mm")
  const [measure, setMeasure] = useState<Measure>("pcd")
  const [cw, setCw] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { layout, errors, alternate } = calculate(
    input,
    unit,
    measure,
    cw,
    lang
  )
  const locked = alternate === undefined && input.size.trim() !== ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <label className="grid min-w-0 content-start gap-1.5">
        <span className={key === "size" ? "sr-only" : ""}>
          {m[key === "size" ? measure : key]}
        </span>
        <Input
          dir="ltr"
          className="h-11 font-normal md:text-base"
          inputMode={
            key === "count"
              ? "numeric"
              : key === "size" || key === "hole"
                ? "decimal"
                : "text"
          }
          value={input[key]}
          placeholder={key === "hole" ? m.optional : "0"}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key : undefined}
        />
        {error && (
          <span className="text-destructive" role="alert" id={id + key}>
            {m[error]}
          </span>
        )}
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 text-sm font-medium sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base">{m.settings}</h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setInput(initial)
              setMeasure("pcd")
              setCw(false)
              setUnit("mm")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="grid min-w-0 gap-1.5">
            {m.unit}
            <select
              className={select}
              value={unit}
              onChange={(e) => {
                const next = e.target.value as Unit
                setInput(convert(input, next, lang))
                setUnit(next)
              }}
            >
              <option value="mm">mm</option>
              <option value="in">in</option>
            </select>
          </label>
          {field("count")}
        </div>
        <fieldset className="grid min-w-0 gap-2">
          <legend className="mb-2">{m.measure}</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["pcd", "spacing"] as const).map((next) => (
              <Button
                key={next}
                type="button"
                variant={next === measure ? "default" : "outline"}
                aria-pressed={next === measure}
                disabled={next !== measure && locked}
                title={
                  next !== measure && locked && layout
                    ? m.lengthError
                    : undefined
                }
                className="px-2 text-center"
                onClick={() => {
                  if (next === measure) return
                  if (alternate !== undefined)
                    setInput({ ...input, size: editNumber(alternate, lang) })
                  setMeasure(next)
                }}
              >
                {m[next]}
              </Button>
            ))}
          </div>
          {field("size")}
        </fieldset>
        <div className="grid grid-cols-2 items-end gap-3">
          {field("centerX")}
          {field("centerY")}
        </div>
        {field("start")}
        <label className="grid min-w-0 gap-1.5">
          {m.direction}
          <select
            className={select}
            value={cw ? "cw" : "ccw"}
            onChange={(e) => setCw(e.target.value === "cw")}
          >
            <option value="ccw">{m.ccw}</option>
            <option value="cw">{m.cw}</option>
          </select>
        </label>
        {field("hole")}
        <p className="text-sm font-normal text-muted-foreground">{m.guide}</p>
        {layout?.overlap && (
          <p role="alert" className="text-destructive">
            {m.overlap}
          </p>
        )}
      </div>
      {layout && <Results m={m} lang={lang} layout={layout} unit={unit} />}
    </fieldset>
  )
}
