/// <reference lib="es2023.intl" />
import type Decimal from "decimal.js"
import { useState, useEffect, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, ChevronDown } from "@workspace/ui/icons"
import {
  initial,
  calculate,
  isVolume,
  type Unit,
  type Field,
  type Shape,
  type Position,
} from "./core/compression"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const volumes = [
  "swept",
  "chamber",
  "seal",
  "crown",
  "offset",
  "clearance",
] as const

export default function CompressionCalculator({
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
  const [inputs, setInputs] = useState(() => initial(lang, true))
  const [unit, setUnit] = useState<Unit>("mm")
  const [shape, setShape] = useState<Shape>("dish")
  const [position, setPosition] = useState<Position>("below")
  const { display, errors, result, invalid } = calculate(
    inputs,
    unit,
    shape,
    position,
    lang
  )
  const empty = Object.values(display).every((s) => !s.trim())
  function format(value: Decimal) {
    const n = value.isZero() ? value.abs() : value
    return new Intl.NumberFormat(lang, {
      useGrouping: false,
      ...(n.abs().lt(0.01)
        ? { maximumSignificantDigits: 3 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    }).format(n.toFixed() as `${number}`)
  }
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const ratio = result ? format(result.ratio) + ":1" : ""
  const rows =
    result &&
    volumes.map((k) => ({ label: m[k], value: format(result[k]) + " cc" }))
  const copy = rows
    ? [
        m.ratio + " · " + isolate(ratio),
        m.per,
        ...rows.map((r) => r.label + " · " + isolate(r.value)),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]} <bdi dir="ltr">({isVolume(key) ? "cc" : unit})</bdi>
        </label>
        <Input
          id={id + key}
          ref={key === "bore" ? first : undefined}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 px-2 tabular-nums md:text-base"
          value={display[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) =>
            setInputs({ ...inputs, [key]: { text: e.target.value, unit } })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function choice<T extends Shape | Position>(
    key: "shape" | "position",
    options: T[],
    value: T,
    change: (v: T) => void
  ) {
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div className="relative flex min-h-11 items-center gap-1 rounded-lg border border-input px-2 text-sm focus-within:ring-2 focus-within:ring-ring">
          <span aria-hidden="true" className="min-w-0 flex-1">
            {m[value]}
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
          <select
            id={id + key}
            className="absolute inset-0 size-full cursor-pointer opacity-0 dark:scheme-dark"
            value={value}
            onChange={(e) => change(e.target.value as T)}
          >
            {options.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <select
            dir="ltr"
            aria-label={m.unit}
            className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>mm</option>
            <option>in</option>
          </select>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInputs(initial(lang, empty))
              if (empty) {
                setUnit("mm")
                setShape("dish")
                setPosition("below")
              }
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {field("bore")}
          {field("stroke")}
          {field("gasket")}
          {field("thickness")}
          <div className="col-span-2 grid">{field("chamber")}</div>
          {field("crown")}
          {choice<Shape>("shape", ["dish", "dome"], shape, setShape)}
          {field("deck")}
          {choice<Position>(
            "position",
            ["below", "above"],
            position,
            setPosition
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.zero}</p>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.ratio}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {rows ? (
            <>
              <strong className="text-3xl tracking-tight">
                <bdi dir="ltr">{ratio}</bdi>
              </strong>
              <h3 className="border-t pt-4 text-sm text-muted-foreground">
                {m.per}
              </h3>
              <dl className="grid gap-3">
                {rows.map(({ label, value }) => (
                  <div className={row} key={label}>
                    <dt className="text-sm">{label}</dt>
                    <dd dir="ltr" className="font-medium">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p
              className={invalid ? "text-destructive" : "text-muted-foreground"}
            >
              {invalid ? m.invalid : Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
