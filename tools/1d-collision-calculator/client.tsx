/// <reference lib="es2023.intl" />
import type Decimal from "decimal.js"
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  example as sample,
  blank,
  type Inputs,
  type Mode,
} from "./core/collision"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
type Field = keyof Inputs
export default function CollisionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("elastic")
  const example = { ...sample, e: Number(sample.e).toLocaleString(lang) }
  const [input, setInput] = useState(example)
  const empty = Object.entries(input).every(
    ([key, v]) => (key === "e" && mode !== "custom") || !v.trim()
  )
  const { errors, apart, result } = calculate(input, mode, lang)
  function format(v: Decimal, digits = 10) {
    return new Intl.NumberFormat(lang, {
      maximumSignificantDigits: digits,
      useGrouping: false,
      notation: v.e >= 10 || v.e < -5 ? "scientific" : "standard",
    }).format(v.toFixed() as `${number}`)
  }
  // Increase precision only when rounding hides a real difference.
  function pair(
    a: Decimal,
    b: Decimal,
    unit: string,
    difference: () => string
  ): [string, string] {
    let first = format(a)
    let second = format(b)
    if (!a.eq(b) && first === second) {
      first = format(a, 21)
      second = format(b, 21)
      if (first === second) {
        return [
          `≈ ${first} ${unit}`,
          `≈ ${second} ${unit} (${difference()} ${unit})`,
        ]
      }
    }
    return [first + " " + unit, second + " " + unit]
  }
  function outcomes() {
    if (!result)
      return { v1: "", v2: "", momentum: "", before: "", after: "", lost: "" }
    const { v1, v2, momentum, before, after, lost } = result
    const [left, right] = pair(
      v1,
      v2,
      "m/s",
      () => "v₂ − v₁ ≈ " + format(v2.minus(v1))
    )
    const [initial, final] = pair(
      before,
      after,
      "J",
      () => "ΔK ≈ −" + format(lost)
    )
    return {
      v1: left,
      v2: right,
      momentum: format(momentum) + " kg·m/s",
      before: initial,
      after: final,
      lost: format(lost) + " J",
    }
  }
  const values = outcomes()
  const rows = (Object.keys(values) as (keyof typeof values)[]).map((key) => ({
    key,
    text: values[key],
  }))
  const copy = result
    ? rows
        .map(
          ({ key, text }) =>
            m[key] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  function field(key: Field, unit: string) {
    const error = errors[key]
    return (
      <div
        className={
          unit
            ? "row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5"
            : "grid min-w-0 gap-1.5"
        }
      >
        <Label htmlFor={id + key} className="flex-wrap gap-y-1 leading-snug">
          {m[key]}
          {unit && (
            <bdi dir="ltr" className="text-muted-foreground">
              ({unit})
            </bdi>
          )}
        </Label>
        <div>
          <Input
            id={id + key}
            required
            autoComplete="off"
            inputMode={unit === "m/s" ? "text" : "decimal"}
            dir="ltr"
            className="h-11 tabular-nums md:text-base"
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
            value={input[key]}
            onChange={(ev) =>
              setInput({
                ...input,
                [key]: ev.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {error && (
            <p
              className="mt-1 text-sm text-destructive"
              id={id + key + "error"}
              role="alert"
            >
              {m[error]}
            </p>
          )}
        </div>
      </div>
    )
  }
  function reset(next: typeof example) {
    setInput(next)
    document.getElementById(id + "m1")?.focus()
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "mode"}>{m.type}</Label>
          <select
            id={id + "mode"}
            value={mode}
            onChange={(ev) => setMode(ev.target.value as Mode)}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
          >
            {(["elastic", "stick", "custom"] as const).map((k) => (
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {mode === "custom" && field("e", "")}
        <p className="text-sm text-muted-foreground">{m.direction}</p>
        <div className="grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 sm:grid-cols-2">
          {field("m1", "kg")}
          {field("u1", "m/s")}
          {field("m2", "kg")}
          {field("u2", "m/s")}
        </div>
        {apart && (
          <p role="alert" className="text-sm text-destructive">
            {m.closing}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            className={action}
            disabled={!empty}
            onClick={() => reset(example)}
          >
            <RotateCcw />
            {m.example}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className={action}
            disabled={empty}
            onClick={() => reset(blank)}
          >
            <Trash2 />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="text-base font-semibold">{m.results}</h2>
        <dl className="grid min-w-0 gap-3 tabular-nums">
          {rows.map(({ key, text }) => (
            <div
              key={key}
              aria-live={key === "v1" || key === "v2" ? "polite" : undefined}
              aria-atomic="true"
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <dt className="text-sm font-medium">{m[key]}</dt>
              <dd
                className={
                  key === "v1" || key === "v2"
                    ? "text-2xl font-semibold"
                    : "text-lg font-medium"
                }
              >
                <bdi dir="ltr">{text || "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        {!result && !apart && !Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          disabled={!ready}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
