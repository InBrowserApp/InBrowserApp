import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  convert,
  editable,
  ends,
  example,
  units,
  type Field,
  type Target,
  type Measurement,
} from "./core/port"
import type english from "./messages/en.json"
export type Messages = typeof english

const initialUnits = {
  volume: example.volumeUnit,
  diameter: example.diameterUnit,
  length: example.lengthUnit,
}

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"

export default function SubwooferPortLengthCalculator({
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
  const [displayUnits, setDisplayUnits] = useState(initialUnits)
  function display(key: Measurement) {
    const from = input[`${key}Unit`]
    const to = displayUnits[key]
    const factors: Record<string, number> = units[key]
    return from === to
      ? input[key]
      : convert(input[key], factors[from]!, factors[to]!, lang)
  }
  const { invalid, impossible, result } = calculate(input, lang)
  const { target } = input
  const forward = target === "length"
  const known = forward ? "frequency" : "length"
  function solve(next: Target) {
    const value =
      result &&
      (forward
        ? result.length / units.length[input.lengthUnit]
        : result.frequency)
    setInput({
      ...input,
      target: next,
      [target]: value ? editable(value, lang) : input[target],
    })
  }
  function field(key: Field) {
    const error = invalid[key]
    const measurement = key === "frequency" || key === "count" ? null : key
    return (
      <div className={label}>
        <label htmlFor={id + key}>{m[key]}</label>
        <div className="flex items-center gap-2">
          <Input
            id={id + key}
            className="h-11 min-w-0 font-normal tabular-nums md:text-base"
            dir="ltr"
            inputMode={key === "count" ? "numeric" : "decimal"}
            autoComplete="off"
            value={measurement ? display(measurement) : input[key]}
            onChange={(event) =>
              setInput({
                ...input,
                [key]: event.target.value,
                ...(measurement && {
                  [measurement + "Unit"]: displayUnits[measurement],
                }),
              })
            }
            aria-invalid={!!error}
            aria-describedby={
              error
                ? id + key + "error"
                : key === "volume"
                  ? id + "hint"
                  : undefined
            }
          />
          {measurement ? (
            <select
              dir="ltr"
              className={select + " w-24 shrink-0 font-normal"}
              aria-label={m[key] + " · " + m.unit}
              value={displayUnits[measurement]}
              onChange={(event) =>
                setDisplayUnits({
                  ...displayUnits,
                  [measurement]: event.target.value,
                })
              }
            >
              {Object.keys(units[measurement]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          ) : (
            key === "frequency" && <bdi className="shrink-0">Hz</bdi>
          )}
        </div>
        {error && (
          <span
            id={id + key + "error"}
            className="text-sm font-normal text-destructive"
          >
            {key === "count" ? m.integer : m.positive}
          </span>
        )}
        {key === "volume" && (
          <p
            id={id + "hint"}
            className="text-sm font-normal text-muted-foreground"
          >
            {m.hint}
          </p>
        )}
      </div>
    )
  }
  function measure(x: number, unit: string) {
    const options: Intl.NumberFormatOptions =
      x < 0.01 || x >= 1e7
        ? { maximumSignificantDigits: 4, notation: "scientific" }
        : { maximumFractionDigits: 2 }
    return x.toLocaleString(lang, options) + " " + unit
  }
  const lengths = (cm: number) =>
    measure(cm, "cm") + " · " + measure(cm / units.length.in, "in")
  const rows: [keyof Messages, string][] = []
  if (result) {
    const length = lengths(result.length)
    const frequency = measure(result.frequency, "Hz")
    rows.push(
      [target, forward ? length : frequency],
      [known, forward ? frequency : length],
      [
        "area",
        measure(result.area, "cm²") +
          " · " +
          measure(result.area / units.length.in ** 2, "in²"),
      ],
      ["correction", lengths(result.correction)]
    )
  }
  const copy = result
    ? (
        [
          ...rows,
          ["volume", display("volume") + " " + displayUnits.volume],
          ["diameter", display("diameter") + " " + displayUnits.diameter],
          ["count", input.count],
          ["ends", m[input.ends]],
        ] satisfies [keyof Messages, string][]
      )
        .map(
          ([key, value]) =>
            m[key] +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-sm font-medium" htmlFor={id}>
            {m.solve}
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput(example)
              setDisplayUnits(initialUnits)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <select
          className={select + " -mt-2 w-full"}
          id={id}
          value={target}
          onChange={(event) => solve(event.target.value as Target)}
        >
          <option value="length">{m.length}</option>
          <option value="frequency">{m.frequency}</option>
        </select>
        {field("volume")}
        {field(known)}
        {field("diameter")}
        {field("count")}
        <label className={label}>
          {m.ends}
          <select
            className={select + " w-full font-normal"}
            value={input.ends}
            onChange={(e) =>
              setInput({ ...input, ends: e.target.value as keyof typeof ends })
            }
          >
            {Object.keys(ends).map((key) => (
              <option key={key} value={key}>
                {m[key as keyof typeof ends]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <section className={panel} aria-label={m[target]}>
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-4">
              {rows.map(([key, value], i) => (
                <div
                  key={key}
                  className={
                    i === 0 ? "grid gap-2 border-b pb-4" : "grid gap-1"
                  }
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd
                    className={
                      i === 0
                        ? "text-2xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p
              className={
                impossible ? "text-destructive" : "text-muted-foreground"
              }
            >
              {impossible ? m.impossible : m.missing}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-10"
          variant="default"
        />
      </section>
    </fieldset>
  )
}
